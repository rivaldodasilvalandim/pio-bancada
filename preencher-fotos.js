// Preenche a foto do modelo (modelPhoto) de TODOS os registros de BIOS e
// Boardviews que ainda não têm foto, escolhendo a candidata mais parecida da
// mesma busca da tela (Bing Imagens/Wikimedia/Wikipédia/Openverse).
// Pedido de Rivaldo: fazer tudo por ele, sem revisar um a um.
//
// Uso (no servidor, dentro da pasta do sistema):
//   node preencher-fotos.js              -> preenche tudo que falta
//   node preencher-fotos.js --dry-run    -> só mostra o que faria (não grava)
//   node preencher-fotos.js --limite 20  -> no máximo 20 registros nesta rodada
//   node preencher-fotos.js --pausa 4000 -> pausa de 4s entre buscas (padrão 2,5s)
//
// Segurança:
// - Faz backup do arquivo de dados (data/landim.db ou landim.json) antes, com data/hora.
// - Nunca apaga nem troca foto existente; quem já tem foto é pulado (retoma de onde parou).
// - Grava um registro por vez, relendo antes de gravar (não atropela edição feita na tela).
// - Sem candidata confiável, deixa sem foto (card fica com o selo da marca).
// - Ritmo calmo entre buscas e cache por modelo repetido, para não tomar bloqueio.
// - Não imprime senhas/chaves; só marca/modelo e contadores.
'use strict';
const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(BASE_DIR, 'data');
const args = process.argv.slice(2);
const argVal = (name, def) => { const i = args.indexOf(name); return i >= 0 && args[i + 1] != null ? args[i + 1] : def; };
const DRY_RUN = args.includes('--dry-run');
const LIMITE = Math.max(0, parseInt(argVal('--limite', '0'), 10) || 0);
const PAUSA_MS = Math.max(0, parseInt(argVal('--pausa', '2500'), 10) || 0);
const SCORE_MINIMO = 50; // abaixo disso a candidata não é confiável: fica o selo da marca
const sleep = ms => new Promise(r => setTimeout(r, ms));
const stamp = () => new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);

// --- Reaproveita a lógica de busca/download do server.js (mesma da tela) ---
function loadPhotoSearch() {
  const src = fs.readFileSync(path.join(BASE_DIR, 'server.js'), 'utf8');
  const start = src.indexOf('async function fetchJson');
  const endMarker = '// ---------- Integração / sincronização com o MAP-OS ----------';
  const end = src.indexOf(endMarker);
  if (start < 0 || end < 0 || end <= start) throw new Error('Não encontrei a busca de fotos no server.js (marcadores mudaram?).');
  const code = src.slice(start, end);
  // eslint-disable-next-line no-new-func
  return new Function(code + '\nreturn { searchModelPhotos, downloadModelPhoto, parsePhotoSearch };')();
}

// --- Acesso aos dados (SQLite landim.db; fallback landim.json, igual ao server.js) ---
function openStore() {
  const dbFile = path.join(DATA_DIR, 'landim.db');
  const jsonFile = path.join(DATA_DIR, 'landim.json');
  if (fs.existsSync(dbFile)) {
    const { DatabaseSync } = require('node:sqlite');
    const db = new DatabaseSync(dbFile);
    db.exec('PRAGMA busy_timeout = 15000;');
    return {
      kind: 'SQLite (' + dbFile + ')',
      backup() {
        const dest = path.join(DATA_DIR, 'backups', 'landim-antes-fotos-' + stamp() + '.db');
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        try { db.exec("VACUUM INTO '" + dest.replace(/'/g, "''") + "'"); }
        catch (e) { fs.copyFileSync(dbFile, dest); }
        return dest;
      },
      all(name) { return db.prepare('SELECT json FROM col WHERE name=? ORDER BY id').all(name).map(r => JSON.parse(r.json)); },
      get(name, id) { const r = db.prepare('SELECT json FROM col WHERE name=? AND id=?').get(name, id); return r ? JSON.parse(r.json) : null; },
      put(name, obj) { db.prepare('INSERT INTO col(name,id,json) VALUES(?,?,?) ON CONFLICT(name,id) DO UPDATE SET json=excluded.json').run(name, obj.id, JSON.stringify(obj)); },
      close() { try { db.close(); } catch (e) {} }
    };
  }
  if (fs.existsSync(jsonFile)) {
    const store = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
    store.col = store.col || {};
    for (const name of Object.keys(store.col)) { // aceita lista ou objeto por id
      if (Array.isArray(store.col[name])) store.col[name] = Object.fromEntries(store.col[name].map(r => [r.id, r]));
    }
    const persist = () => { fs.writeFileSync(jsonFile + '.tmp', JSON.stringify(store)); fs.renameSync(jsonFile + '.tmp', jsonFile); };
    return {
      kind: 'JSON (' + jsonFile + ')',
      backup() {
        const dest = path.join(DATA_DIR, 'backups', 'landim-antes-fotos-' + stamp() + '.json');
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(jsonFile, dest);
        return dest;
      },
      all(name) { return Object.values(store.col[name] || {}).sort((a, b) => a.id - b.id); },
      get(name, id) { return (store.col[name] || {})[id] || null; },
      put(name, obj) { (store.col[name] ||= {})[obj.id] = obj; persist(); },
      close() {}
    };
  }
  throw new Error('Não achei os dados em ' + DATA_DIR + ' (nem landim.db nem landim.json). Rode dentro da pasta do sistema.');
}

// Mesma montagem de consulta da tela (modelPhotoQuery no app.js).
function queryFor(col, b) {
  const brandModel = [b.brand, b.model].filter(Boolean).join(' ').trim();
  let equipment = 'Notebook';
  if (col === 'boardviews' && /video/i.test(b.category || '')) equipment = 'Placa de vídeo';
  else if (col === 'boardviews' && /placa-m/i.test(b.category || '')) equipment = 'Desktop';
  else if (/desktop|gabinete|all in one|aio/i.test(b.model || '')) equipment = 'Desktop';
  return { equipment, brandModel: brandModel || b.motherboard || '' };
}
const titleOf = b => [b.brand, b.model].filter(Boolean).join(' ') || b.motherboard || ('#' + b.id);
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ');
// Trava extra para gravar sem revisão: o título da candidata precisa citar a
// marca ou um código do modelo (evita foto errada por coincidência de número).
function titleMatches(row, candTitle) {
  const title = ' ' + norm(candTitle).replace(/\s+/g, ' ') + ' ';
  const compact = title.replace(/ /g, '');
  const codes = norm(row.model).split(' ').filter(t => t.length >= 3 && /[a-z]/.test(t) && /\d/.test(t));
  // Com código de modelo (t480, fx505gu, a315), o título precisa citar o código
  // ou a família dele (fx505gu -> fx505): só a marca traz modelo parecido errado.
  if (codes.length) return codes.some(t => title.includes(t) || compact.includes(t)
    || title.includes(t.replace(/[a-z]+$/, '')) || compact.includes(t.replace(/[a-z]+$/, '')));
  const brand = norm(row.brand).trim();
  return !!(brand && title.includes(' ' + brand + ' '));
}
// Mesmo formato que a tela/servidor aceitam para modelPhoto.
const validPhoto = s => typeof s === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(s) && s.length <= 700000;

(async () => {
  const { searchModelPhotos, downloadModelPhoto } = loadPhotoSearch();
  const store = openStore();
  console.log('Dados: ' + store.kind + (DRY_RUN ? '  [DRY-RUN: nada será gravado]' : ''));
  if (!DRY_RUN) console.log('Backup antes de começar: ' + store.backup());

  const cache = new Map(); // consulta -> {photo, source} | null (modelo repetido não busca de novo)
  const report = { preenchidos: 0, reaproveitados: 0, semFoto: 0, jaTinham: 0, semModelo: 0, erros: 0 };
  let processed = 0, searches = 0;
  const startedAt = Date.now();

  for (const col of ['bios', 'boardviews']) {
    const rows = store.all(col);
    const missing = rows.filter(b => !b.modelPhoto);
    console.log('\n' + col + ': ' + rows.length + ' registro(s), ' + missing.length + ' sem foto.');
    report.jaTinham += rows.length - missing.length;
    for (const row of missing) {
      if (LIMITE && processed >= LIMITE) break;
      const { equipment, brandModel } = queryFor(col, row);
      if (brandModel.length < 3) { report.semModelo++; continue; }
      processed++;
      const key = (equipment + '|' + brandModel).toLowerCase();
      try {
        let found = cache.get(key);
        if (found === undefined) {
          if (searches > 0 && PAUSA_MS) await sleep(PAUSA_MS);
          searches++;
          const q = [equipment, brandModel].filter(Boolean).join(' ').trim();
          const candidates = (await searchModelPhotos(q, equipment, brandModel))
            .filter(c => c.score >= SCORE_MINIMO && titleMatches(row, c.title))
            .sort((a, b) => b.score - a.score);
          found = null;
          for (const cand of candidates.slice(0, 5)) {
            for (const url of [cand.url, cand.thumb].filter(Boolean)) {
              try {
                const photo = await downloadModelPhoto(url);
                if (validPhoto(photo)) { found = { photo, source: cand.source || 'busca', score: cand.score, title: cand.title }; break; }
              } catch (e) { /* tenta a próxima candidata */ }
            }
            if (found) break;
            await sleep(400);
          }
          cache.set(key, found);
          if (found) console.log('[' + col + ' #' + row.id + '] ' + titleOf(row) + ' -> foto de "' + String(found.title).slice(0, 70) + '" (' + found.source + ', nota ' + found.score + ')');
          else console.log('[' + col + ' #' + row.id + '] ' + titleOf(row) + ' -> sem candidata confiável, fica o selo da marca.');
        } else if (found) {
          report.reaproveitados++;
          console.log('[' + col + ' #' + row.id + '] ' + titleOf(row) + ' -> mesma foto do modelo já buscado.');
        }
        if (!found) { report.semFoto++; continue; }
        if (DRY_RUN) { report.preenchidos++; continue; }
        // Relê antes de gravar: se ganhou foto na tela nesse meio-tempo, não mexe.
        const fresh = store.get(col, row.id);
        if (!fresh || fresh.modelPhoto) { report.jaTinham++; continue; }
        fresh.modelPhoto = found.photo;
        fresh.modelPhotoSource = found.source;
        fresh.updatedAt = new Date().toISOString();
        store.put(col, fresh);
        report.preenchidos++;
      } catch (e) {
        report.erros++;
        console.log('[' + col + ' #' + row.id + '] ' + titleOf(row) + ' -> ERRO: ' + e.message);
        await sleep(PAUSA_MS); // respiro extra depois de erro/bloqueio
      }
    }
    if (LIMITE && processed >= LIMITE) { console.log('\nLimite de ' + LIMITE + ' registro(s) atingido nesta rodada. Rode de novo para continuar de onde parou.'); break; }
  }

  store.close();
  const mins = Math.round((Date.now() - startedAt) / 60000 * 10) / 10;
  console.log('\n===== Relatório =====');
  console.log('Fotos preenchidas: ' + report.preenchidos + ' (destas, ' + report.reaproveitados + ' reaproveitando modelo repetido)');
  console.log('Sem foto confiável (selo da marca): ' + report.semFoto);
  console.log('Já tinham foto (pulados): ' + report.jaTinham);
  console.log('Sem marca/modelo para buscar: ' + report.semModelo);
  console.log('Erros: ' + report.erros);
  console.log('Buscas feitas: ' + searches + ' · tempo: ' + mins + ' min' + (DRY_RUN ? ' · DRY-RUN, nada gravado' : ''));
})().catch(e => { console.error('Falhou: ' + e.message); process.exit(1); });

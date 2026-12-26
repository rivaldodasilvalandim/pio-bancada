# 🔧 Pio-Bancada — Ordens de Serviço para Assistência Técnica

**Pio-Bancada** é o sistema completo e gratuito para **assistência técnica de informática**, criado por **Rivaldo Landim** (Landim Informática).

**Versão atual: Pio-Bancada v3.1**
Funciona no celular e no computador, na nuvem ou 100% local, em português.

![Logo](public/logo.png)

## ⬇️ Baixar e instalar

### 🪟 Windows (jeito mais fácil — pessoa comum, sem programação)

1. Clique em **[⬇️ Baixar o Pio-Bancada v3.1 para Windows](https://github.com/rivaldodasilvalandim/pio-bancada/releases/latest)** (vai abrir a página da versão mais nova).
2. Nessa página, em **Assets**, clique em **`Pio-Bancada-v3.1-Windows.zip`** para baixar.
3. Abra o arquivo baixado e clique em **Extrair tudo** (ou clique com o botão direito → **Extrair tudo...**).
4. Abra o **`Pio-Bancada-Instalador.exe`** e siga o instalador: **Avançar → Instalar → Concluir**. Não precisa de senha de administrador.
5. Abra o **Pio-Bancada** pelo ícone novo na área de trabalho (escudo azul com **L**).
6. Na primeira abertura, crie a **senha do administrador**. Pronto: já abre com uma **base de demonstração** para conhecer o programa sem cadastrar nada.

> ⚠️ **O Windows pode mostrar uma tela azul do SmartScreen** (“O Windows protegeu seu computador”), porque o programa é novo e ainda não tem assinatura digital paga. É normal em programa independente. Para continuar: clique em **Mais informações** → **Executar assim mesmo**.

**Para começar do zero** (apagar a demonstração e usar com seus dados de verdade):

> **Configurações → Backup → 🗑️ Excluir demonstração e começar do zero**

Apaga **só** os dados de exemplo. Suas configurações, senha e dados reais ficam.

**Requisitos (Windows):**

- Windows 10 ou 11 (64 bits)
- Cerca de 200 MB livres em disco
- Internet só para baixar; depois o programa funciona **100% local, sem internet** (a sincronização com a nuvem é opcional)
- Se faltar o Microsoft Edge WebView2 (componente gratuito da Microsoft), o próprio instalador baixa e instala

**Atualizar depois:** baixe a versão nova e instale **por cima** — seus dados ficam guardados e não são apagados.

### 🐧 Servidor / nuvem e 💻 código-fonte

Quer rodar na sua nuvem ou mexer no código? Veja **🚀 Como instalar** mais abaixo (Node.js 22+).

## 📸 Telas do sistema

Prints reais do Pio-Bancada com a **base de demonstração** (dados fictícios):

### Painel — modo claro
![Painel do Pio-Bancada em modo claro](docs/screenshots/painel-claro.png)

### Painel — modo escuro preto
![Painel do Pio-Bancada em modo escuro preto](docs/screenshots/painel-escuro.png)

### Ordens de serviço
![Tela de ordens de serviço](docs/screenshots/ordens-de-servico.png)

### Financeiro
![Tela do financeiro](docs/screenshots/financeiro.png)

### Banco de BIOS
![Banco de BIOS do Pio-Bancada](docs/screenshots/banco-de-bios.png)

### Boardviews
![Banco de Boardviews do Pio-Bancada](docs/screenshots/boardviews.png)

### No celular
<img src="docs/screenshots/celular-painel.png" alt="Painel do Pio-Bancada no celular" width="320">

## ✨ O que ele faz

- 🧾 **Ordens de serviço** completas: defeito, diagnóstico, solução, serviços e peças, status, prioridade, fotos antes/depois, assinatura do cliente na tela
- 🌐 **Área do cliente** por link (sem login): andamento do serviço etapa por etapa, aprovação de orçamento e **Pix com QR Code**
- 👥 **Clientes** com busca automática por CNPJ e foto de perfil
- 🛠️ **Serviços** e 📦 **estoque** com fotinha de cada item, alerta de estoque baixo e lista de compras
- 🛒 **Vendas** com baixa de estoque e 💰 **financeiro** (receber/pagar, Pix, cartão em parcelas, boleto, parcial)
- 🖨️ **Impressão A4 e cupom térmico 80mm** com Pix + QR Code no rodapé e termos de garantia
- 💾 **Banco de BIOS** e 🧩 **Banco de Boardviews** (notebook, placa-mãe de PC e placa de vídeo), com catálogos de fontes oficiais
- 🔌 Integração com gravador **CH341A** no programa local do Windows (AsProgrammer em português)
- ✈️ **Telegram dentro do sistema**: conecta só com QR Code, vê as conversas e baixa BIOS/boardviews dos grupos
- 🔔 **Aviso de manutenção preventiva**: limpeza/pasta térmica hoje, aviso da próxima em 3 meses, com WhatsApp e Google Agenda
- 📅 **Agenda de visitas** visível na página inicial, junto com os cards
- ✨ **IA (Google Gemini)** para corrigir/melhorar textos da OS, organizar cadastro por CNPJ e analisar relatórios
- 💬 **Assistente de IA (chatbot)** em janela Glass com botão flutuante ✨ em todas as telas: conversa sobre como usar o sistema, ajuda no diagnóstico técnico (notebook, placa-mãe, impressora, rede, BIOS/CH341A) e monta mensagens para clientes, conhecendo só um resumo agregado da bancada (sem dados pessoais de clientes); a chave do Gemini fica só no servidor, nunca no navegador
- 🎨 **Temas em degradê** + tema personalizado, modo claro/**noturno preto de verdade (Glass preto, sem azul-marinho/dourado)**/seguir o Windows, estilos visuais (Glass, Neon, Minimalista, Premium, Colorido) e **conjuntos de ícones** do menu e dos cartões (Colorido, Linha fina, Sólido, Emoji, Neon, Glass, Minimalista e os inspirados no HyperOS 3: HyperOS, HyperOS Glass e HyperOS Noturno), **visualizador de boardview embutido (.brd/.bv/.bvr/.bdv/.cad/PDF/imagem/ZIP, zoom, busca, virar lado; .fz/.tvw criptografados com extração parcial e programa externo), botões de ação das listas (Glass, HyperOS, Neon, Linha fina, Sólido, Minimalista), **cartões personalizáveis** (Padrão, Glass, HyperOS, Neon, Minimalista, Premium e Colorido, com cor própria por cartão do painel, tamanho, arredondamento, sombra, reordenar e mostrar/ocultar cartões), cartão principal do painel personalizável** (banner Glass moderno/chique — Notebook Glass, Glass chique, Neon, Minimalista, Premium, só degradê ou foto própria — com título, subtítulo, alinhamento, altura, força da foto, informações escolhidas: resumo da bancada, endereço da loja, Pix da loja com QR Code, WhatsApp, horário, slogan, e-mail e texto personalizado, e botões escolhidos), **Configurações → Temas simples e limpo, só com Banner, Ícones e Temas** (clica numa opção e só ela abre; cards se editam direto no painel e claro/escuro/seguir o Windows também fica no painel), **ferramentas dos cards só no modo Editar cards** (arrastar para mudar de posição, −/＋ para aumentar/diminuir, esticar pelo canto, cor e remover — painel limpo no uso normal, sem pílula de ferramentas sempre visível), **aba Emitente** (nome da empresa, responsável, CPF/CNPJ, endereço/cidade/UF/CEP, WhatsApp/telefone, e-mail, Pix, horário e slogan — o banner puxa automaticamente desse cadastro), **barrinha de personalização no topo da área de trabalho** (🃏 Editar cards, 🎨 Temas, 🖼️ Banner e 🧩 Ícones em Glass, atalhos que abrem Configurações → Temas já na seção certa) e **botão ✏️ Editar banner dentro do próprio banner** (só administrador, abre direto a personalização do cartão principal), **cartão do usuário/Administrador em Glass moderno** no rodapé do menu lateral (avatar de iniciais com sessão ativa, nome/@, crédito e versão, aparência, baixar aplicativo, minha senha e sair organizados; versão compacta no menu “Mais” do celular), **Editar cards no painel** (arrastar para reordenar, esticar largura/altura pelo canto, cor por card, remover e galeria de cards para adicionar — incluindo clientes, estoque baixo, a pagar, visitas de hoje, **notícias de tecnologia** por RSS público gratuito com cache e link para a matéria, e **clima**), relógio 24h e previsão do tempo na barra superior, **aba de Logs** (logins, OS criadas/editadas, sincronizações, backups e erros, com filtros, busca e download em .txt — só administrador e sem registrar senhas, chaves ou tokens), **painel ocupando a largura toda no computador** e **cartão do usuário sólido e bem legível**
- ⚙️ **Configurações por abas**: Emitente, Empresa, Temas, Usuários e permissões, E-mail (SMTP), WhatsApp, IA, Backup, Sincronização e Telegram
- 🔄 **Sincronização automática vice-versa PC ↔ nuvem**: fez qualquer coisa no programa local, sobe para a nuvem em segundos; mudou na nuvem, desce para o PC (ao abrir, logo após salvar e de tempos em tempos, com fila e nova tentativa automática se estiver sem internet, indicador de pendente/sincronizado e botão **🔄 Sincronizar agora** bem visível no painel). Criar nos dois lados ao mesmo tempo não apaga nada (identidade única por registro), exclusões propagam, arquivos de BIOS/boardview e fotos de modelo vão progressivamente sem travar a troca. Integração com MAP-OS também incluída
- 🛡️ **Ícone escudo azul com L e circuito** no aplicativo, no programa do Windows (atalhos, instalador e desinstalador) e no navegador
- 📷 **IA lê foto da placa** e sugere defeitos prováveis e testes de bancada (com aviso para conferir com medição)
- ✅ **Teste de bancada guiado** por tipo de equipamento (notebook, PC, celular, impressora), salvo na OS
- 🧮 **Calculadora de orçamento com margem** (peças + mão de obra + margem % = preço, aplica na OS)
- 🔁 **Peças emprestadas/teste**: quem pegou, quando, devolver até, cobrança no WhatsApp
- 🏆 **Ranking de defeitos mais comuns** nos Relatórios, a partir das OS
- ✍️ **Assinatura do cliente pelo link**, desenhando no celular dele, registrada na OS
- 🏷️ **Feira de usados**: catálogo com foto e preço, compartilhar anúncio no WhatsApp
- ⏳ **Alerta de OS parada** há muitos dias no painel e no sino (dias configurável)
- ◆ **Mercado Pago integrado**: Pix automático com QR Code e **baixa automática da OS** ao confirmar (webhook/consulta), **link de pagamento no cartão em até 12x**, aviso quando o Pix cai e **fechamento do dia** conferindo sistema × Mercado Pago. O Access Token é colado dentro do sistema (Configurações → Pagamentos) e fica só no servidor — sem token, o Pix manual continua
- 💾 **Backup automático** toda noite às 23h, com histórico e restauração

## 🧪 Base de demonstração

Na **primeira abertura** o sistema já vem com uma base de demonstração fictícia
(clientes, OS, serviços, estoque, vendas e financeiro de exemplo, tudo marcado
como **demonstração**) para você conhecer cada tela sem cadastrar nada.

Quando quiser começar de verdade:

> **Configurações → Backup → 🗑️ Excluir demonstração e começar do zero**

Isso apaga **só** os registros de demonstração. Suas configurações, usuários,
senhas e qualquer dado real são preservados. Também dá para recarregar a
demonstração depois pelo botão **🧪 Carregar demonstração** na mesma tela.

## 🚀 Como instalar

### Opção 1 — Testar no seu computador

Requer [Node.js 22+](https://nodejs.org).

```bash
git clone <url-deste-repositorio>
cd pio-bancada
npm install
PORT=8080 DATA_DIR=./data node server.js
# abra http://localhost:8080 e crie a senha do administrador
```

### Opção 2 — Servidor na nuvem (Ubuntu)

```bash
git clone <url-deste-repositorio>
cd pio-bancada
npm install
sudo bash install.sh
```

O instalador copia o sistema para `/opt/landim-sistema`, cria o serviço
systemd (sobe sozinho ao ligar), agenda o backup diário às 23h e mostra a URL.
Abra a URL, crie a senha do administrador e pronto.

> Para HTTPS com domínio, coloque Caddy ou Nginx + Certbot na frente
> (proxy para a porta 80).

### Opção 3 — Programa local do Windows

A versão 100% local (janela própria, sem navegador, dados no PC, com o
gravador CH341A integrado) está pronta para baixar na
[página de Releases](https://github.com/rivaldodasilvalandim/pio-bancada/releases/latest)
— passo a passo em **⬇️ Baixar e instalar**, no topo desta página.

## 📱 Aplicativo no celular (Android e iOS)

Dentro do sistema, em **Configurações → ℹ️ Sobre → 📱 Baixar o aplicativo
Pio-Bancada** (e no botão **📱 Baixar aplicativo** do menu):

- 🤖 **Android**: botão **Baixar aplicativo Android (APK)** + **QR Code** para
  baixar apontando a câmera do celular. O link do APK é editável na mesma tela;
  em branco, o sistema serve o arquivo `public/Pio-Bancada.apk` — coloque o
  seu APK compilado com esse nome nessa pasta, ou cole a URL onde ele estiver
  publicado. Este repositório não traz APK pronto (cada instalação aponta para
  o seu servidor).
- 🍎 **iPhone/iPad (iOS)**: o iPhone não instala APK; a tela mostra o passo a
  passo **Safari → Compartilhar → Adicionar à Tela de Início**, que vira um
  ícone igual a um aplicativo. Há também campo editável para o link da
  **App Store/TestFlight** quando existir.

## 🔒 Segurança e privacidade

- Senhas guardadas só como hash (scrypt), nunca exibidas
- Chave de IA, sessão do Telegram, tokens de sincronização e senha de e-mail
  ficam **só no servidor/PC**, fora do backup exportado
- Este repositório **não contém** dados reais, senhas, chaves nem arquivos de
  BIOS/boardview de terceiros — só código e dados fictícios de demonstração
- Faça backup regularmente (o automático das 23h já ajuda) e use HTTPS em produção

## 🛠️ Tecnologia

Node.js + SQLite (`node:sqlite`), sem framework. Interface em HTML/CSS/JS puro,
responsiva para celular e computador. Dependências: `telegram` (GramJS, login
por QR Code) e `qrcode-generator`.

## 📄 Licença

MIT — veja [LICENSE](LICENSE). **Pio-Bancada**, criado por **Rivaldo Landim** — Landim Informática. 💙

## 💚 Ajudou?

Se o **Pio-Bancada** te ajudou e quiser ajudar, meu Pix é:

**rivaldodasilvalandim@gmail.com**

Obrigado! 🙏


## ✨ Novidades v3.1 — Gestão

Financeiro+ (contas a pagar com aviso, fluxo previsto, meta com barrinha, custo/lucro por OS, comissão, DRE, cobrança WhatsApp, loja/pessoal), clientes (aniversário, sumido, avaliação Google), estoque (código de barras, fornecedor, peça parada), bancada (tempo de reparo, foto antes/depois), vendas (cupom, troca/devolução, garantia), equipe (ponto, tarefas, chat interno, permissões), marketing (post de OS entregue, promoção da semana), agenda com rota no mapa, contratos mensais com geração automática, orçamento que vira OS em 1 toque, backup automático diário, recibo com QR, garantia por peça, satisfação pós-entrega, catálogo público em `/catalogo` e IA respondendo o cliente no portal só com informações públicas da OS.

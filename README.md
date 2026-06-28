# 中 Mandarim — PWA para aprender chinês (HSK 1 e HSK 2)

Aplicativo web progressivo (PWA) para **falantes de português** estudarem mandarim
do zero. Todo o conteúdo — traduções, explicações e exemplos — está em português.
Funciona **100% offline** depois do primeiro carregamento e pode ser **instalado**
na tela inicial do celular ou no desktop.

Feito com **HTML, CSS e JavaScript puro** — sem frameworks e **sem etapa de build**.

## ✨ Funcionalidades

- **Vocabulário** com mais de 200 palavras (todas as ~150 do HSK 1 + dezenas do HSK 2),
  organizadas por **nível** e por **tema** (saudações, números, família, comida, tempo,
  verbos, lugares, objetos, adjetivos, gramática…).
  Cada palavra mostra **caractere, pinyin com marcação de tom, tradução em português e
  uma frase de exemplo** (com pinyin e tradução).
- **Flashcards com repetição espaçada (SRS)** — vire o cartão e marque "Sei" / "Não sei";
  o app agenda as revisões automaticamente.
- **Quizzes de múltipla escolha** em 3 modos: caractere → significado, pinyin → caractere
  e **áudio → caractere**.
- **Exercício de associação** (ligar caractere ao significado).
- **Treino de tons** — ouça e identifique o tom correto.
- **Pronúncia em chinês** (zh-CN) via **Web Speech API**.
- **Seções de estudo**: os **4 tons + tom neutro** e os **radicais/componentes** básicos.
- **Progresso e estatísticas**: palavras dominadas, taxa de acerto, ofensiva de dias.
- **Tema claro/escuro** alternável e **layout responsivo** (celular e computador).
- Progresso salvo no **localStorage**, com **exportar/importar** backup.

## ▶️ Como rodar localmente

O app usa um **service worker**, que **não funciona** abrindo o arquivo direto
(`file://`). É preciso servir os arquivos por **HTTP**. Escolha uma opção:

### Python (já vem instalado na maioria dos sistemas)

```bash
cd mandarim
python -m http.server 8000
# ou, em alguns sistemas:
python3 -m http.server 8000
```

Depois abra no navegador: <http://localhost:8000>

### Node.js (alternativa)

```bash
cd mandarim
npx serve .
# ou
npx http-server -p 8000
```

### VS Code

Use a extensão **Live Server** e clique em "Go Live".

## 📲 Instalar como app

1. Abra o endereço acima no navegador (Chrome/Edge no Android ou desktop, Safari no iPhone).
2. No Android/desktop, aparecerá o banner **"Instalar"** (evento `beforeinstallprompt`),
   ou use o menu do navegador → **"Instalar app" / "Adicionar à tela inicial"**.
3. No iPhone (Safari): toque em **Compartilhar → Adicionar à Tela de Início**.

Instalado, ele abre em **tela cheia** (modo `standalone`), como um aplicativo nativo.

> 💡 Para ouvir a pronúncia, o dispositivo precisa de uma **voz em chinês (zh-CN)**
> instalada no sistema. A maioria dos celulares já tem; em alguns desktops pode ser
> necessário instalar o pacote de idioma chinês.

## 🗂️ Estrutura do projeto

```
mandarim/
├── index.html          # Casca do app e navegação
├── manifest.json       # Manifesto do PWA (instalação)
├── sw.js               # Service worker (cache offline)
├── css/
│   └── styles.css      # Estilos + tema claro/escuro
├── js/
│   ├── data.js         # Conteúdo: vocabulário, tons, radicais
│   ├── store.js        # Progresso (localStorage) + repetição espaçada
│   ├── speech.js       # Pronúncia (Web Speech API)
│   ├── ui.js           # Utilidades de interface
│   ├── flashcards.js   # Flashcards (SRS)
│   ├── quiz.js         # Quizzes de múltipla escolha
│   ├── practice.js     # Associação + treino de tons
│   └── app.js          # Navegação, tema, instalação, painel, vocabulário
└── icons/              # Ícones do app (PNG + SVG)
```

## 🔧 Notas técnicas

- **Offline**: ao abrir pela primeira vez via HTTP, o service worker faz cache de todos
  os arquivos. Depois, o app funciona sem internet.
- **Atualizações**: ao alterar arquivos, incremente a versão do cache (`CACHE`) em `sw.js`
  para forçar a atualização.
- **Dados do usuário** ficam apenas no dispositivo (localStorage). Use
  *Configurações → Exportar progresso* para backup.

Bons estudos! 加油！💪

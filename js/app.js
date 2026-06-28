/* app.js — Núcleo do aplicativo: navegação, tema, instalação (PWA),
 * painel inicial, navegador de vocabulário, seções de estudo e configurações. */

const App = (() => {
  const { el, shuffle, audioButton, progressBar, toast } = UI;
  const { VOCAB, THEMES, TONES, RADICALS } = window.APP_DATA;

  const routes = {};          // name -> render() => Node
  const routeTitles = {};     // name -> título exibido
  let deferredInstall = null; // evento beforeinstallprompt

  function register(name, title, render) {
    routes[name] = render;
    routeTitles[name] = title;
  }

  /* ---------------- Navegação por hash ---------------- */
  function go(name, params = '') {
    location.hash = '#/' + name + (params ? '?' + params : '');
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '') || 'home';
    const [path, query] = raw.split('?');
    return { name: path || 'home', query: new URLSearchParams(query || '') };
  }

  function renderRoute() {
    const { name, query } = parseHash();
    const render = routes[name] || routes.home;
    const view = document.getElementById('view');
    view.innerHTML = '';
    window.scrollTo(0, 0);
    try {
      view.appendChild(render(query));
    } catch (e) {
      console.error(e);
      view.appendChild(el('p', { class: 'muted', text: 'Algo deu errado ao abrir esta seção.' }));
    }
    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-nav') === name);
    });
    // Fecha o menu no mobile após navegar.
    document.body.classList.remove('nav-open');
  }

  /* ---------------- Tema claro/escuro ---------------- */
  function applyTheme() {
    const pref = Store.getSettings().theme;
    const dark = pref === 'dark' || (pref === 'auto' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0f172a' : '#e11d48');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
  }

  function toggleTheme() {
    const cur = Store.getSettings().theme;
    const dark = document.documentElement.classList.contains('dark');
    Store.setSetting('theme', dark ? 'light' : 'dark');
    applyTheme();
  }

  /* ---------------- Instalação (PWA) ---------------- */
  function setupInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstall = e;
      const banner = document.getElementById('install-banner');
      if (banner) banner.hidden = false;
    });
    window.addEventListener('appinstalled', () => {
      deferredInstall = null;
      const banner = document.getElementById('install-banner');
      if (banner) banner.hidden = true;
      toast('App instalado! 🎉');
    });
  }

  async function promptInstall() {
    if (!deferredInstall) {
      toast('Use o menu do navegador para "Adicionar à tela inicial".');
      return;
    }
    deferredInstall.prompt();
    await deferredInstall.userChoice;
    deferredInstall = null;
    const banner = document.getElementById('install-banner');
    if (banner) banner.hidden = true;
  }

  /* ---------------- Painel inicial ---------------- */
  function renderHome() {
    const total = VOCAB.length;
    const known = Store.knownCount(VOCAB);
    const studied = Store.studiedCount(VOCAB);
    const pct = total ? (known / total) * 100 : 0;
    const acc = Store.quizAccuracy();
    const streak = Store.getStreak();
    const { due, fresh } = Store.countDue(VOCAB);

    const frag = el('div', { class: 'page' });

    frag.appendChild(el('section', { class: 'hero' }, [
      el('h1', { class: 'hero-title', html: '学中文 <span class="hero-sub">Aprenda Mandarim</span>' }),
      el('p', { class: 'muted', text: 'HSK 1 e HSK 2 — para falantes de português. Estude um pouco todo dia. 加油！' }),
    ]));

    // Progresso geral
    const prog = el('section', { class: 'card' }, [
      el('div', { class: 'row between' }, [
        el('strong', { text: 'Seu progresso' }),
        el('span', { class: 'muted', text: `${known}/${total} dominadas` }),
      ]),
      progressBar(pct),
    ]);
    frag.appendChild(prog);

    // Cartões de estatística
    const stats = el('section', { class: 'stat-grid' }, [
      statCard('📚', studied, 'palavras vistas'),
      statCard('🏆', known, 'dominadas'),
      statCard('🎯', acc + '%', 'acerto em quizzes'),
      statCard('🔥', streak, streak === 1 ? 'dia seguido' : 'dias seguidos'),
    ]);
    frag.appendChild(stats);

    // Chamada para revisão
    if (due > 0 || fresh > 0) {
      const msg = due > 0
        ? `Você tem ${due} ${due === 1 ? 'palavra' : 'palavras'} para revisar hoje.`
        : `Pronto para aprender ${Math.min(fresh, 10)} palavras novas?`;
      frag.appendChild(el('section', { class: 'card cta' }, [
        el('div', {}, [el('strong', { text: 'Revisão do dia' }), el('p', { class: 'muted', text: msg })]),
        el('button', { class: 'btn primary', text: 'Começar →', onclick: () => go('flashcards') }),
      ]));
    }

    // Menu de seções
    const menu = el('section', { class: 'menu-grid' });
    const items = [
      { r: 'flashcards', icon: '🃏', t: 'Flashcards', d: 'Repetição espaçada' },
      { r: 'quiz', icon: '✅', t: 'Quizzes', d: 'Múltipla escolha' },
      { r: 'match', icon: '🔗', t: 'Associação', d: 'Ligar caractere e sentido' },
      { r: 'tones-train', icon: '🎵', t: 'Treino de tons', d: 'Ouça e identifique' },
      { r: 'vocab', icon: '📖', t: 'Vocabulário', d: 'Por nível e tema' },
      { r: 'tones', icon: '🔉', t: 'Os tons', d: 'Os 4 tons + neutro' },
      { r: 'radicals', icon: '部', t: 'Radicais', d: 'Componentes dos caracteres' },
      { r: 'stats', icon: '📊', t: 'Estatísticas', d: 'Seu desempenho' },
    ];
    items.forEach(it => {
      menu.appendChild(el('button', { class: 'menu-card', onclick: () => go(it.r) }, [
        el('span', { class: 'menu-icon', text: it.icon }),
        el('span', { class: 'menu-title', text: it.t }),
        el('span', { class: 'menu-desc', text: it.d }),
      ]));
    });
    frag.appendChild(menu);

    return frag;
  }

  function statCard(icon, value, label) {
    return el('div', { class: 'stat' }, [
      el('div', { class: 'stat-icon', text: icon }),
      el('div', { class: 'stat-value', text: String(value) }),
      el('div', { class: 'stat-label', text: label }),
    ]);
  }

  /* ---------------- Componente: cartão de palavra ---------------- */
  function wordCard(w) {
    const theme = THEMES.find(t => t.key === w.theme);
    return el('article', { class: 'word-card' }, [
      el('div', { class: 'word-head' }, [
        el('div', { class: 'word-hanzi', text: w.hanzi }),
        audioButton(w.hanzi, 'Ouvir ' + w.hanzi),
      ]),
      el('div', { class: 'word-pinyin', text: w.pinyin }),
      el('div', { class: 'word-pt', text: w.pt }),
      el('div', { class: 'word-ex' }, [
        el('span', { class: 'ex-hanzi', text: w.ex }),
        el('span', { class: 'ex-pinyin', text: w.exPinyin }),
        el('span', { class: 'ex-pt', text: w.exPt }),
      ]),
      el('div', { class: 'word-tags' }, [
        el('span', { class: 'tag level-' + w.level, text: 'HSK ' + w.level }),
        theme ? el('span', { class: 'tag', text: theme.icon + ' ' + theme.label }) : null,
      ]),
    ]);
  }

  /* ---------------- Navegador de vocabulário ---------------- */
  function renderVocab(query) {
    const state = { level: query.get('level') || 'all', theme: query.get('theme') || 'all', q: '' };
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '📖 Vocabulário' }));

    const search = el('input', {
      class: 'search', type: 'search', placeholder: 'Buscar caractere, pinyin ou português…',
      oninput: (e) => { state.q = e.target.value.trim().toLowerCase(); renderList(); },
    });
    page.appendChild(search);

    // Filtros de nível
    const levelRow = el('div', { class: 'chips' });
    [['all', 'Todos'], ['1', 'HSK 1'], ['2', 'HSK 2']].forEach(([val, lbl]) => {
      levelRow.appendChild(el('button', {
        class: 'chip' + (state.level === val ? ' active' : ''),
        text: lbl,
        onclick: (e) => { state.level = val; setActive(levelRow, e.target); renderList(); },
      }));
    });
    page.appendChild(levelRow);

    // Filtros de tema
    const themeRow = el('div', { class: 'chips' });
    themeRow.appendChild(el('button', {
      class: 'chip' + (state.theme === 'all' ? ' active' : ''),
      text: 'Todos os temas',
      onclick: (e) => { state.theme = 'all'; setActive(themeRow, e.target); renderList(); },
    }));
    THEMES.forEach(t => {
      themeRow.appendChild(el('button', {
        class: 'chip' + (state.theme === t.key ? ' active' : ''),
        text: t.icon + ' ' + t.label,
        onclick: (e) => { state.theme = t.key; setActive(themeRow, e.target); renderList(); },
      }));
    });
    page.appendChild(themeRow);

    const count = el('p', { class: 'muted count' });
    page.appendChild(count);

    const list = el('div', { class: 'word-grid' });
    page.appendChild(list);

    function setActive(row, target) {
      row.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      target.classList.add('active');
    }

    function renderList() {
      const items = VOCAB.filter(w => {
        if (state.level !== 'all' && String(w.level) !== state.level) return false;
        if (state.theme !== 'all' && w.theme !== state.theme) return false;
        if (state.q) {
          const hay = (w.hanzi + w.pinyin + w.pt).toLowerCase();
          if (!hay.includes(state.q)) return false;
        }
        return true;
      });
      list.innerHTML = '';
      count.textContent = `${items.length} ${items.length === 1 ? 'palavra' : 'palavras'}`;
      if (!items.length) {
        list.appendChild(el('p', { class: 'muted', text: 'Nenhuma palavra encontrada.' }));
        return;
      }
      items.forEach(w => list.appendChild(wordCard(w)));
    }

    renderList();
    return page;
  }

  /* ---------------- Seção: os tons ---------------- */
  function renderTones() {
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '🔉 Os tons do mandarim' }));
    page.appendChild(el('p', { class: 'muted', text: 'O mandarim tem 4 tons principais e um tom neutro. O tom muda completamente o significado da palavra. Toque em 🔊 para ouvir cada exemplo.' }));

    // Exemplo clássico ma
    page.appendChild(el('div', { class: 'card highlight' }, [
      el('strong', { text: 'A mesma sílaba "ma", cinco significados:' }),
      el('p', { class: 'muted', text: 'mā (妈, mãe) · má (麻, dormente) · mǎ (马, cavalo) · mà (骂, xingar) · ma (吗, partícula)' }),
    ]));

    TONES.forEach(t => {
      const card = el('article', { class: 'tone-card' }, [
        el('div', { class: 'tone-badge', text: t.n === 5 ? '·' : String(t.n) }),
        el('div', { class: 'tone-body' }, [
          el('div', { class: 'row between' }, [
            el('strong', { text: t.nome }),
            el('span', { class: 'tone-mark', text: t.marca }),
          ]),
          el('p', { text: t.desc }),
          el('p', { class: 'muted', text: '💡 ' + t.dica }),
          el('div', { class: 'row tone-example' }, [
            el('span', { class: 'tone-ex-hanzi', text: t.exemplo.hanzi }),
            el('span', { class: 'tone-ex-pinyin', text: t.exemplo.pinyin }),
            el('span', { class: 'muted', text: '— ' + t.exemplo.pt }),
            audioButton(t.exemplo.hanzi, 'Ouvir ' + t.exemplo.hanzi),
          ]),
        ]),
      ]);
      card.style.setProperty('--tone-color', t.cor);
      page.appendChild(card);
    });

    return page;
  }

  /* ---------------- Seção: radicais ---------------- */
  function renderRadicals() {
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '部 Radicais e componentes' }));
    page.appendChild(el('p', { class: 'muted', text: 'Os caracteres chineses são feitos de partes menores chamadas radicais. Reconhecê-los ajuda a adivinhar o sentido e a memorizar caracteres novos.' }));

    const grid = el('div', { class: 'radical-grid' });
    RADICALS.forEach(r => {
      grid.appendChild(el('article', { class: 'radical-card' }, [
        el('div', { class: 'radical-head' }, [
          el('span', { class: 'radical-char', text: r.radical }),
          el('span', { class: 'radical-pinyin', text: r.pinyin }),
        ]),
        el('div', { class: 'radical-sense', text: r.sentido }),
        el('p', { text: r.desc }),
        el('p', { class: 'muted', text: 'Ex.: ' + r.exemplos }),
      ]));
    });
    page.appendChild(grid);
    return page;
  }

  /* ---------------- Estatísticas ---------------- */
  function renderStats() {
    const total = VOCAB.length;
    const known = Store.knownCount(VOCAB);
    const studied = Store.studiedCount(VOCAB);
    const st = Store.getState();
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '📊 Estatísticas' }));

    page.appendChild(el('div', { class: 'card' }, [
      el('div', { class: 'row between' }, [
        el('strong', { text: 'Palavras dominadas' }),
        el('span', { class: 'muted', text: `${known} de ${total}` }),
      ]),
      progressBar(total ? known / total * 100 : 0),
    ]));

    page.appendChild(el('section', { class: 'stat-grid' }, [
      statCard('📚', studied, 'palavras vistas'),
      statCard('🏆', known, 'dominadas'),
      statCard('🔥', Store.getStreak(), 'dias seguidos'),
      statCard('🎯', Store.quizAccuracy() + '%', 'acerto geral'),
    ]));

    // Desempenho por modo de quiz
    const modes = {
      'char-mean': 'Caractere → significado',
      'pinyin-char': 'Pinyin → caractere',
      'audio-char': 'Áudio → caractere',
    };
    page.appendChild(el('h3', { class: 'section-sub', text: 'Quizzes por modo' }));
    const table = el('div', { class: 'stat-list' });
    let any = false;
    for (const key in modes) {
      const m = st.quiz.byMode[key];
      if (!m || !m.answered) continue;
      any = true;
      const pct = Math.round(m.correct / m.answered * 100);
      table.appendChild(el('div', { class: 'stat-line' }, [
        el('span', { text: modes[key] }),
        el('span', { class: 'muted', text: `${m.correct}/${m.answered} (${pct}%)` }),
      ]));
    }
    table.appendChild(statLine('Treino de tons', st.tones));
    table.appendChild(statLine('Associação', st.match));
    if (!any && !st.tones.answered && !st.match.answered) {
      table.appendChild(el('p', { class: 'muted', text: 'Faça alguns exercícios para ver suas estatísticas aqui.' }));
    }
    page.appendChild(table);

    page.appendChild(el('div', { class: 'row gap center', style: 'margin-top:1rem' }, [
      el('button', { class: 'btn primary', text: 'Praticar agora', onclick: () => go('quiz') }),
    ]));
    return page;
  }

  function statLine(label, obj) {
    if (!obj || !obj.answered) return document.createComment('');
    const pct = Math.round(obj.correct / obj.answered * 100);
    return el('div', { class: 'stat-line' }, [
      el('span', { text: label }),
      el('span', { class: 'muted', text: `${obj.correct}/${obj.answered} (${pct}%)` }),
    ]);
  }

  /* ---------------- Configurações ---------------- */
  function renderSettings() {
    const s = Store.getSettings();
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '⚙️ Configurações' }));

    // Tema
    const themeSel = el('select', {
      class: 'select',
      onchange: (e) => { Store.setSetting('theme', e.target.value); applyTheme(); },
    }, [
      optEl('auto', 'Automático (sistema)', s.theme),
      optEl('light', 'Claro', s.theme),
      optEl('dark', 'Escuro', s.theme),
    ]);
    page.appendChild(settingRow('Tema', themeSel));

    // Velocidade da voz
    const rate = el('input', {
      type: 'range', min: '0.5', max: '1.2', step: '0.05', value: String(s.ttsRate),
      oninput: (e) => { Store.setSetting('ttsRate', parseFloat(e.target.value)); },
    });
    page.appendChild(settingRow('Velocidade da pronúncia', rate));
    if (!Speech.supported) {
      page.appendChild(el('p', { class: 'muted', text: '⚠️ Seu navegador não suporta síntese de voz.' }));
    } else if (!Speech.hasChineseVoice()) {
      page.appendChild(el('p', { class: 'muted', text: 'ℹ️ Nenhuma voz em chinês foi detectada; a pronúncia pode não soar correta. Em alguns sistemas é preciso instalar o pacote de voz chinês.' }));
    }

    // Mostrar pinyin primeiro nos flashcards
    const pinyinFirst = el('input', {
      type: 'checkbox', ...(s.showPinyinFirst ? { checked: 'checked' } : {}),
      onchange: (e) => Store.setSetting('showPinyinFirst', e.target.checked),
    });
    page.appendChild(settingRow('Mostrar pinyin junto no flashcard', pinyinFirst));

    // Dados
    page.appendChild(el('h3', { class: 'section-sub', text: 'Meus dados' }));
    page.appendChild(el('div', { class: 'row wrap gap' }, [
      el('button', { class: 'btn', text: '⬇️ Exportar progresso', onclick: exportProgress }),
      el('label', { class: 'btn' }, [
        '⬆️ Importar progresso',
        el('input', { type: 'file', accept: 'application/json', hidden: 'hidden', onchange: importProgress }),
      ]),
      el('button', { class: 'btn danger', text: '🗑️ Apagar tudo', onclick: resetProgress }),
    ]));

    page.appendChild(el('p', { class: 'muted small', text: 'Seu progresso fica salvo apenas neste dispositivo (localStorage). Exporte para fazer backup.' }));

    return page;
  }

  function optEl(val, label, current) {
    return el('option', { value: val, ...(val === current ? { selected: 'selected' } : {}) }, label);
  }

  function settingRow(label, control) {
    return el('div', { class: 'setting-row' }, [
      el('label', { class: 'setting-label', text: label }),
      control,
    ]);
  }

  function exportProgress() {
    const blob = new Blob([Store.exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = el('a', { href: url, download: 'mandarim-progresso.json' });
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast('Progresso exportado.');
  }

  function importProgress(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        Store.importData(reader.result);
        toast('Progresso importado!');
        renderRoute();
      } catch (err) {
        toast('Arquivo inválido.');
      }
    };
    reader.readAsText(file);
  }

  function resetProgress() {
    if (confirm('Tem certeza? Isso apaga todo o seu progresso neste dispositivo.')) {
      Store.reset();
      toast('Tudo apagado.');
      go('home');
    }
  }

  /* ---------------- Inicialização ---------------- */
  function init() {
    register('home', 'Início', renderHome);
    register('vocab', 'Vocabulário', renderVocab);
    register('tones', 'Os tons', renderTones);
    register('radicals', 'Radicais', renderRadicals);
    register('stats', 'Estatísticas', renderStats);
    register('settings', 'Configurações', renderSettings);

    // Módulos de exercícios registram suas próprias rotas, se carregados.
    if (window.Flashcards) Flashcards.init(App);
    if (window.Quiz) Quiz.init(App);
    if (window.Practice) Practice.init(App);

    applyTheme();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('menu-toggle').addEventListener('click', () => {
      document.body.classList.toggle('nav-open');
    });
    const installBtn = document.getElementById('install-btn');
    if (installBtn) installBtn.addEventListener('click', promptInstall);
    const installClose = document.getElementById('install-close');
    if (installClose) installClose.addEventListener('click', () => {
      document.getElementById('install-banner').hidden = true;
    });

    setupInstall();
    window.addEventListener('hashchange', renderRoute);
    renderRoute();

    // Garante que o progresso seja gravado ao sair.
    window.addEventListener('beforeunload', () => Store.flush());

    registerServiceWorker();
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(err => {
          console.warn('Service worker não registrado:', err);
        });
      });
    }
  }

  return { register, go, init, wordCard, applyTheme };
})();

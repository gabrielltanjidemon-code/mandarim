/* practice.js — Exercício de associação (ligar caractere ao significado)
 * e treino de tons (ouvir e identificar o tom). */

const Practice = (() => {
  const { el, shuffle, sample, audioButton, progressBar, toast } = UI;
  let App;

  function init(app) {
    App = app;
    App.register('match', 'Associação', renderMatch);
    App.register('tones-train', 'Treino de tons', renderToneTrain);
  }

  /* ---------------- Associação ---------------- */
  function renderMatch(query) {
    const { VOCAB } = window.APP_DATA;
    const level = query.get('level');
    const pool = level ? VOCAB.filter(w => String(w.level) === level) : VOCAB;
    const PAIRS = 5;

    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '🔗 Associação' }));
    page.appendChild(el('p', { class: 'muted', text: 'Toque em um caractere e depois no significado correspondente.' }));

    const board = el('div', { class: 'match-board' });
    page.appendChild(board);

    function newRound() {
      const items = sample(pool, PAIRS);
      const left = shuffle(items);
      const right = shuffle(items);
      let selected = null;
      let matched = 0;

      board.innerHTML = '';
      const colL = el('div', { class: 'match-col' });
      const colR = el('div', { class: 'match-col' });

      left.forEach(w => {
        const b = el('button', { class: 'match-item' }, [
          el('span', { class: 'mi-hanzi', text: w.hanzi }),
          el('span', { class: 'mi-pinyin', text: w.pinyin }),
        ]);
        b._w = w; b._side = 'L';
        b.addEventListener('click', () => pick(b));
        colL.appendChild(b);
      });
      right.forEach(w => {
        const b = el('button', { class: 'match-item', text: w.pt });
        b._w = w; b._side = 'R';
        b.addEventListener('click', () => pick(b));
        colR.appendChild(b);
      });

      board.appendChild(colL);
      board.appendChild(colR);

      function pick(btn) {
        if (btn.classList.contains('done')) return;
        if (!selected) {
          clearSel();
          selected = btn;
          btn.classList.add('sel');
          if (btn._side === 'L') Speech.speak(btn._w.hanzi);
          return;
        }
        if (selected === btn) { clearSel(); selected = null; return; }
        if (selected._side === btn._side) { // trocou de seleção no mesmo lado
          clearSel();
          selected = btn;
          btn.classList.add('sel');
          return;
        }
        // Tem um de cada lado: avalia.
        const isMatch = selected._w.id === btn._w.id;
        Store.recordMatch(isMatch);
        if (isMatch) {
          [selected, btn].forEach(b => { b.classList.remove('sel'); b.classList.add('done'); b.disabled = true; });
          selected = null;
          matched++;
          if (matched === PAIRS) roundDone();
        } else {
          const a = selected, c = btn;
          [a, c].forEach(b => b.classList.add('miss'));
          setTimeout(() => [a, c].forEach(b => b.classList.remove('miss', 'sel')), 600);
          selected = null;
        }
      }

      function clearSel() {
        board.querySelectorAll('.match-item.sel').forEach(b => b.classList.remove('sel'));
      }

      function roundDone() {
        setTimeout(() => {
          board.innerHTML = '';
          board.appendChild(el('div', { class: 'card center' }, [
            el('div', { class: 'big-emoji', text: '✨' }),
            el('h3', { text: 'Tudo certo!' }),
            el('div', { class: 'row gap center' }, [
              el('button', { class: 'btn primary', text: 'Mais 5', onclick: newRound }),
              el('button', { class: 'btn', text: 'Início', onclick: () => App.go('home') }),
            ]),
          ]));
        }, 450);
      }
    }

    newRound();
    return page;
  }

  /* ---------------- Treino de tons ---------------- */
  // Detecta o tom (1–4, ou 5 = neutro) a partir da marca no pinyin.
  const TONE_MAP = {
    '1': 'āēīōūǖ', '2': 'áéíóúǘ', '3': 'ǎěǐǒǔǚ', '4': 'àèìòùǜ',
  };
  function detectTone(pinyin) {
    for (const ch of pinyin) {
      for (const t in TONE_MAP) {
        if (TONE_MAP[t].includes(ch)) return parseInt(t, 10);
      }
    }
    return 5; // sem marca = tom neutro
  }

  function renderToneTrain() {
    const { VOCAB, TONES } = window.APP_DATA;
    // Usa palavras de uma sílaba (1 caractere) para o tom ficar claro.
    const mono = VOCAB.filter(w => [...w.hanzi].length === 1);

    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '🎵 Treino de tons' }));
    if (!Speech.supported) {
      page.appendChild(el('div', { class: 'card center' }, [
        el('p', { text: 'Este treino precisa de síntese de voz, que seu navegador não suporta.' }),
        el('button', { class: 'btn', text: 'Ver explicação dos tons', onclick: () => App.go('tones') }),
      ]));
      return page;
    }
    page.appendChild(el('p', { class: 'muted', text: 'Ouça a palavra e identifique o tom. (Tom neutro = sem marca.)' }));

    const counter = el('p', { class: 'muted center small' });
    page.appendChild(counter);
    const stage = el('div', { class: 'tone-train-stage' });
    page.appendChild(stage);

    const TOTAL = 10;
    const session = { i: 0, correct: 0, locked: false };

    function update() {
      if (session.i >= TOTAL) return finish();
      session.locked = false;
      const w = mono[Math.floor(Math.random() * mono.length)];
      const tone = detectTone(w.pinyin);
      counter.textContent = `${session.i + 1} de ${TOTAL} · acertos: ${session.correct}`;
      stage.innerHTML = '';

      const card = el('div', { class: 'card center' }, [
        el('button', { class: 'big-audio', text: '🔊', title: 'Ouvir', onclick: () => Speech.speak(w.hanzi) }),
        el('div', { class: 'muted small', text: 'Toque para ouvir de novo' }),
      ]);
      stage.appendChild(card);
      setTimeout(() => Speech.speak(w.hanzi), 250);

      const opts = el('div', { class: 'tone-options' });
      TONES.forEach(t => {
        const b = el('button', { class: 'tone-option' }, [
          el('span', { class: 'to-num', text: t.n === 5 ? '·' : String(t.n) }),
          el('span', { class: 'to-name', text: t.n === 5 ? 'neutro' : t.n + 'º tom' }),
        ]);
        b.style.setProperty('--tone-color', t.cor);
        b.addEventListener('click', () => choose(b, t.n, tone, w, opts));
        opts.appendChild(b);
      });
      stage.appendChild(opts);
    }

    function choose(btn, picked, answer, w, opts) {
      if (session.locked) return;
      session.locked = true;
      const ok = picked === answer;
      Store.recordTone(ok);
      if (ok) session.correct++;
      opts.querySelectorAll('.tone-option').forEach(b => b.disabled = true);
      btn.classList.add(ok ? 'right' : 'wrong');
      if (!ok) {
        // Os botões estão na ordem dos tons (índice 0 = 1º tom … índice 4 = neutro = 5).
        opts.querySelectorAll('.tone-option').forEach((b, idx) => {
          if ((idx + 1) === answer) b.classList.add('right');
        });
      }
      stage.appendChild(el('div', { class: 'quiz-feedback ' + (ok ? 'ok' : 'no') }, [
        el('div', { text: ok ? '✓ Isso!' : '✗ Era o tom ' + (answer === 5 ? 'neutro' : answer) }),
        el('div', { class: 'fb-word' }, [
          el('span', { class: 'fb-hanzi', text: w.hanzi }),
          el('span', { class: 'fb-pinyin', text: w.pinyin }),
          el('span', { class: 'fb-pt', text: '— ' + w.pt }),
        ]),
        el('button', { class: 'btn primary block', text: session.i + 1 >= TOTAL ? 'Ver resultado' : 'Próxima →', onclick: () => { session.i++; update(); } }),
      ]));
    }

    function finish() {
      const pct = Math.round(session.correct / TOTAL * 100);
      stage.innerHTML = '';
      counter.textContent = '';
      stage.appendChild(el('div', { class: 'card center' }, [
        el('div', { class: 'big-emoji', text: pct >= 80 ? '🎉' : '🎵' }),
        el('h3', { text: `${session.correct}/${TOTAL} (${pct}%)` }),
        el('div', { class: 'row gap center' }, [
          el('button', { class: 'btn primary', text: 'De novo', onclick: () => App.go('tones-train') }),
          el('button', { class: 'btn', text: 'Explicação dos tons', onclick: () => App.go('tones') }),
        ]),
      ]));
    }

    update();
    return page;
  }

  return { init };
})();

window.Practice = Practice;

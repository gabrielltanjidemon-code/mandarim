/* quiz.js — Quizzes de múltipla escolha.
 * Modos:
 *   char-mean   : caractere  → significado (português)
 *   pinyin-char : pinyin     → caractere
 *   audio-char  : áudio (TTS) → caractere
 */

const Quiz = (() => {
  const { el, shuffle, sample, audioButton, progressBar, toast } = UI;
  let App;

  const MODES = {
    'char-mean':   { label: 'Caractere → significado', icon: '汉', prompt: 'O que significa este caractere?' },
    'pinyin-char': { label: 'Pinyin → caractere',      icon: '🅰️', prompt: 'Qual caractere corresponde a este pinyin?' },
    'audio-char':  { label: 'Áudio → caractere',       icon: '🔊', prompt: 'Ouça e escolha o caractere correto.' },
  };

  function init(app) {
    App = app;
    App.register('quiz', 'Quizzes', render);
  }

  function render(query) {
    const mode = query.get('mode');
    if (mode && MODES[mode]) return renderQuiz(mode, query);
    return renderMenu();
  }

  function renderMenu() {
    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '✅ Quizzes' }));
    page.appendChild(el('p', { class: 'muted', text: 'Escolha um modo. Cada quiz tem 10 perguntas.' }));
    const grid = el('div', { class: 'menu-grid' });
    for (const key in MODES) {
      const m = MODES[key];
      if (key === 'audio-char' && !Speech.supported) continue;
      grid.appendChild(el('button', { class: 'menu-card', onclick: () => App.go('quiz', 'mode=' + key) }, [
        el('span', { class: 'menu-icon', text: m.icon }),
        el('span', { class: 'menu-title', text: m.label }),
        el('span', { class: 'menu-desc', text: m.prompt }),
      ]));
    }
    page.appendChild(grid);
    return page;
  }

  function renderQuiz(mode, query) {
    const { VOCAB } = window.APP_DATA;
    const level = query.get('level');
    let pool = level ? VOCAB.filter(w => String(w.level) === level) : VOCAB;
    // Para o modo pinyin/áudio→caractere, precisa de distratores com caracteres distintos.
    const N = Math.min(10, pool.length);
    const questions = sample(pool, N);

    const page = el('div', { class: 'page' });
    page.appendChild(el('div', { class: 'row between' }, [
      el('h2', { class: 'page-title', text: MODES[mode].icon + ' ' + MODES[mode].label }),
      el('button', { class: 'btn small', text: '✕', title: 'Sair', onclick: () => App.go('quiz') }),
    ]));

    const bar = progressBar(0);
    page.appendChild(bar);
    const counter = el('p', { class: 'muted center small' });
    page.appendChild(counter);
    const stage = el('div', { class: 'quiz-stage' });
    page.appendChild(stage);

    const session = { i: 0, correct: 0, locked: false };

    function update() {
      if (session.i >= questions.length) return finish();
      session.locked = false;
      const w = questions[session.i];
      bar.querySelector('.progress-fill').style.width = (session.i / questions.length * 100) + '%';
      counter.textContent = `Pergunta ${session.i + 1} de ${questions.length}`;
      stage.innerHTML = '';
      stage.appendChild(buildQuestion(w));
    }

    function buildQuestion(w) {
      const wrap = el('div', {});
      // Enunciado
      let promptNode;
      if (mode === 'char-mean') {
        promptNode = el('div', { class: 'quiz-prompt' }, [
          el('div', { class: 'quiz-hanzi', text: w.hanzi }),
          audioButton(w.hanzi, 'Ouvir ' + w.hanzi),
        ]);
      } else if (mode === 'pinyin-char') {
        promptNode = el('div', { class: 'quiz-prompt' }, [
          el('div', { class: 'quiz-pinyin', text: w.pinyin }),
        ]);
      } else { // audio-char
        promptNode = el('div', { class: 'quiz-prompt' }, [
          el('button', { class: 'big-audio', text: '🔊', title: 'Ouvir de novo', onclick: () => Speech.speak(w.hanzi) }),
          el('div', { class: 'muted small', text: 'Toque para ouvir de novo' }),
        ]);
        // Toca automaticamente ao abrir.
        setTimeout(() => Speech.speak(w.hanzi), 250);
      }
      wrap.appendChild(el('p', { class: 'muted center', text: MODES[mode].prompt }));
      wrap.appendChild(promptNode);

      // Opções
      const options = buildOptions(w);
      const optsBox = el('div', { class: 'quiz-options' });
      options.forEach(opt => {
        const btn = el('button', { class: 'quiz-option' }, [labelFor(opt)]);
        btn.addEventListener('click', () => choose(btn, opt, w, optsBox));
        optsBox.appendChild(btn);
      });
      wrap.appendChild(optsBox);
      return wrap;
    }

    function buildOptions(w) {
      // Distratores diferentes da resposta certa.
      const others = shuffle(pool.filter(x => x.id !== w.id)).slice(0, 3);
      return shuffle([w, ...others]);
    }

    function labelFor(opt) {
      // O que é mostrado em cada botão depende do modo.
      if (mode === 'char-mean') return opt.pt;
      return opt.hanzi; // pinyin-char e audio-char mostram caracteres
    }

    function choose(btn, opt, w, optsBox) {
      if (session.locked) return;
      session.locked = true;
      const isRight = opt.id === w.id;
      Store.recordQuiz(mode, isRight);
      if (isRight) session.correct++;
      // Marca visualmente.
      optsBox.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
      btn.classList.add(isRight ? 'right' : 'wrong');
      if (!isRight) {
        // Destaca a correta.
        optsBox.querySelectorAll('.quiz-option').forEach(b => {
          if (b.textContent === labelFor(w)) b.classList.add('right');
        });
      }
      if (mode !== 'char-mean') Speech.speak(w.hanzi);

      // Feedback + avançar
      const fb = el('div', { class: 'quiz-feedback ' + (isRight ? 'ok' : 'no') }, [
        el('div', { text: isRight ? '✓ Correto!' : '✗ Quase!' }),
        el('div', { class: 'fb-word' }, [
          el('span', { class: 'fb-hanzi', text: w.hanzi }),
          el('span', { class: 'fb-pinyin', text: w.pinyin }),
          el('span', { class: 'fb-pt', text: '— ' + w.pt }),
        ]),
        el('button', { class: 'btn primary block', text: session.i + 1 >= questions.length ? 'Ver resultado' : 'Próxima →', onclick: next }),
      ]);
      stage.firstElementChild.appendChild(fb);
    }

    function next() {
      session.i++;
      update();
    }

    function finish() {
      bar.querySelector('.progress-fill').style.width = '100%';
      counter.textContent = '';
      const pct = Math.round(session.correct / questions.length * 100);
      let emoji = '🎉';
      if (pct < 50) emoji = '💪'; else if (pct < 80) emoji = '👍';
      stage.innerHTML = '';
      stage.appendChild(el('div', { class: 'card center' }, [
        el('div', { class: 'big-emoji', text: emoji }),
        el('h3', { text: `${session.correct}/${questions.length} corretas (${pct}%)` }),
        el('div', { class: 'row gap center' }, [
          el('button', { class: 'btn primary', text: 'Jogar de novo', onclick: () => App.go('quiz', 'mode=' + mode) }),
          el('button', { class: 'btn', text: 'Outros modos', onclick: () => App.go('quiz') }),
        ]),
      ]));
    }

    update();
    return page;
  }

  return { init };
})();

window.Quiz = Quiz;

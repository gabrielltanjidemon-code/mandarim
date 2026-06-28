/* flashcards.js — Flashcards com repetição espaçada.
 * Frente: caractere. Verso: pinyin + significado + exemplo.
 * Botões "Sei" / "Não sei" alimentam o agendador SRS do Store. */

const Flashcards = (() => {
  const { el, audioButton, progressBar, toast } = UI;
  let App;

  function init(app) {
    App = app;
    App.register('flashcards', 'Flashcards', render);
  }

  function render(query) {
    const { VOCAB } = window.APP_DATA;
    const level = query.get('level');
    const theme = query.get('theme');
    let pool = VOCAB;
    if (level) pool = pool.filter(w => String(w.level) === level);
    if (theme) pool = pool.filter(w => w.theme === theme);

    const SESSION_SIZE = 12;
    const queue = Store.getDueCards(pool, SESSION_SIZE);

    const page = el('div', { class: 'page' });
    page.appendChild(el('h2', { class: 'page-title', text: '🃏 Flashcards' }));

    if (!queue.length) {
      page.appendChild(el('div', { class: 'card center' }, [
        el('p', { text: '🎉 Tudo revisado por enquanto!' }),
        el('p', { class: 'muted', text: 'Volte mais tarde — as palavras reaparecem quando chega a hora de revisar.' }),
        el('button', { class: 'btn primary', text: 'Ver vocabulário', onclick: () => App.go('vocab') }),
      ]));
      return page;
    }

    const session = { i: 0, flipped: false, right: 0, wrong: 0, cards: queue };

    const bar = progressBar(0);
    page.appendChild(bar);
    const counter = el('p', { class: 'muted center small' });
    page.appendChild(counter);

    const stage = el('div', { class: 'flash-stage' });
    page.appendChild(stage);

    function update() {
      if (session.i >= session.cards.length) return finish();
      const w = session.cards[session.i];
      session.flipped = false;
      bar.querySelector('.progress-fill').style.width = (session.i / session.cards.length * 100) + '%';
      counter.textContent = `Cartão ${session.i + 1} de ${session.cards.length}`;
      stage.innerHTML = '';
      stage.appendChild(buildCard(w));
    }

    function buildCard(w) {
      const showPinyin = Store.getSettings().showPinyinFirst;
      const front = el('div', { class: 'flash-face front' }, [
        el('div', { class: 'flash-hanzi', text: w.hanzi }),
        showPinyin ? el('div', { class: 'flash-pinyin-hint', text: w.pinyin }) : null,
        el('div', { class: 'muted small', text: 'Toque para virar' }),
      ]);
      const back = el('div', { class: 'flash-face back' }, [
        el('div', { class: 'flash-hanzi small', text: w.hanzi }),
        el('div', { class: 'flash-pinyin', text: w.pinyin }),
        el('div', { class: 'flash-pt', text: w.pt }),
        el('div', { class: 'flash-ex' }, [
          el('div', { class: 'ex-hanzi', text: w.ex }),
          el('div', { class: 'ex-pinyin', text: w.exPinyin }),
          el('div', { class: 'ex-pt', text: w.exPt }),
        ]),
        audioButton(w.hanzi, 'Ouvir ' + w.hanzi),
      ]);

      const inner = el('div', { class: 'flash-inner' }, [front, back]);
      const card = el('div', { class: 'flash-card', onclick: () => flip(card, w) }, [inner]);

      const controls = el('div', { class: 'flash-controls' });
      const reveal = el('button', { class: 'btn block', text: 'Virar cartão 🔄', onclick: () => flip(card, w) });
      const judge = el('div', { class: 'row gap', hidden: 'hidden' }, [
        el('button', { class: 'btn danger block', text: '✗ Não sei', onclick: () => grade(false) }),
        el('button', { class: 'btn success block', text: '✓ Sei', onclick: () => grade(true) }),
      ]);
      controls.appendChild(reveal);
      controls.appendChild(judge);

      card._reveal = reveal;
      card._judge = judge;

      const wrap = el('div', {}, [card, controls]);
      return wrap;
    }

    function flip(card, w) {
      if (session.flipped) return;
      session.flipped = true;
      card.classList.add('flipped');
      card._reveal.hidden = true;
      card._judge.hidden = false;
      if (Speech.supported) Speech.speak(w.hanzi);
    }

    function grade(known) {
      const w = session.cards[session.i];
      Store.review(w.id, known);
      if (known) session.right++; else session.wrong++;
      session.i++;
      update();
    }

    function finish() {
      bar.querySelector('.progress-fill').style.width = '100%';
      counter.textContent = '';
      stage.innerHTML = '';
      stage.appendChild(el('div', { class: 'card center' }, [
        el('div', { class: 'big-emoji', text: '🎉' }),
        el('h3', { text: 'Sessão concluída!' }),
        el('p', { class: 'muted', text: `Você acertou ${session.right} e marcou ${session.wrong} para revisar.` }),
        el('div', { class: 'row gap center' }, [
          el('button', { class: 'btn primary', text: 'Nova sessão', onclick: () => App.go('flashcards') }),
          el('button', { class: 'btn', text: 'Início', onclick: () => App.go('home') }),
        ]),
      ]));
    }

    update();
    return page;
  }

  return { init };
})();

window.Flashcards = Flashcards;

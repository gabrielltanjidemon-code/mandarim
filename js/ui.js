/* ui.js — Funções utilitárias de interface compartilhadas. */

const UI = (() => {
  /* Cria um elemento com atributos e filhos de forma concisa. */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const k in attrs) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else if (k === 'text') node.textContent = attrs[k];
      else if (k.startsWith('on') && typeof attrs[k] === 'function') {
        node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
      } else if (attrs[k] != null) {
        node.setAttribute(k, attrs[k]);
      }
    }
    const kids = Array.isArray(children) ? children : [children];
    for (const c of kids) {
      if (c == null) continue;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    }
    return node;
  }

  /* Embaralha um array (Fisher–Yates), sem mutar o original. */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function sample(arr, n) {
    return shuffle(arr).slice(0, n);
  }

  /* Botão de áudio reutilizável (🔊) que fala um texto chinês. */
  function audioButton(text, label = 'Ouvir pronúncia') {
    const btn = el('button', {
      class: 'audio-btn',
      'aria-label': label,
      title: label,
      onclick: (e) => { e.stopPropagation(); Speech.speak(text); },
    }, '🔊');
    if (!Speech.supported) btn.disabled = true;
    return btn;
  }

  /* Toast simples no rodapé. */
  let toastTimer = null;
  function toast(msg) {
    let t = document.getElementById('toast');
    if (!t) {
      t = el('div', { id: 'toast', class: 'toast' });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* Barra de progresso (0–100). */
  function progressBar(pct) {
    const fill = el('div', { class: 'progress-fill' });
    fill.style.width = Math.max(0, Math.min(100, pct)) + '%';
    return el('div', { class: 'progress', role: 'progressbar', 'aria-valuenow': Math.round(pct) }, fill);
  }

  return { el, shuffle, sample, audioButton, toast, progressBar };
})();

window.UI = UI;

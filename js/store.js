/* store.js — Persistência de progresso e configurações.
 *
 * Usa localStorage. Os dados são pequenos (algumas centenas de palavras com
 * metadados de revisão), então localStorage é suficiente e simples. A estrutura
 * é centralizada num único objeto JSON para facilitar exportar/importar.
 */

const Store = (() => {
  const KEY = 'mandarim:v1';

  const defaults = () => ({
    settings: {
      theme: 'auto',        // 'auto' | 'light' | 'dark'
      showPinyinFirst: false,
      ttsRate: 0.85,
    },
    // Progresso por palavra (chave = id). Cada item de SRS:
    // { box, ease, due (timestamp), reps, lapses, last, known }
    srs: {},
    // Estatísticas de quizzes
    quiz: { answered: 0, correct: 0, byMode: {} },
    tones: { answered: 0, correct: 0 },
    match: { answered: 0, correct: 0 },
    // Histórico de estudo por dia (para "ofensiva"/streak): { 'YYYY-MM-DD': count }
    daily: {},
    createdAt: Date.now(),
  });

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      const parsed = JSON.parse(raw);
      return deepMerge(defaults(), parsed);
    } catch (e) {
      console.warn('Falha ao ler progresso, recomeçando.', e);
      return defaults();
    }
  }

  function deepMerge(base, extra) {
    const out = Array.isArray(base) ? base.slice() : { ...base };
    for (const k in extra) {
      if (extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k])) {
        out[k] = deepMerge(base[k] || {}, extra[k]);
      } else {
        out[k] = extra[k];
      }
    }
    return out;
  }

  let saveTimer = null;
  function save() {
    // Salva de forma "debounced" para não escrever a cada clique.
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flush, 150);
  }
  function flush() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Não foi possível salvar o progresso.', e);
    }
  }

  /* ---------------- Configurações ---------------- */
  function getSettings() { return state.settings; }
  function setSetting(key, value) {
    state.settings[key] = value;
    save();
  }

  /* ---------------- SRS (repetição espaçada) ----------------
   * Algoritmo leve inspirado no SM-2 / Leitner.
   * Intervalos por "caixa" (em dias): 0, 1, 2, 4, 8, 16, 32.
   */
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  const DAY = 24 * 60 * 60 * 1000;

  function getCard(id) {
    return state.srs[id] || null;
  }

  function ensureCard(id) {
    if (!state.srs[id]) {
      state.srs[id] = { box: 0, due: Date.now(), reps: 0, lapses: 0, last: 0, known: false };
    }
    return state.srs[id];
  }

  // grade: true = "Eu sei", false = "Não sei"
  function review(id, grade) {
    const card = ensureCard(id);
    card.reps += 1;
    card.last = Date.now();
    if (grade) {
      card.box = Math.min(card.box + 1, INTERVALS.length - 1);
      // Considera "dominada" a partir da caixa 4 (intervalo de 8 dias).
      card.known = card.box >= 4;
    } else {
      card.lapses += 1;
      card.box = Math.max(0, card.box - 2);
      card.known = false;
    }
    const days = INTERVALS[card.box];
    card.due = Date.now() + days * DAY;
    markStudiedToday();
    save();
    return card;
  }

  // Retorna as palavras "vencidas" (due <= agora), priorizando as mais atrasadas.
  // Inclui palavras nunca vistas como novas (no fim da fila).
  function getDueCards(vocab, limit) {
    const now = Date.now();
    const seen = [];
    const fresh = [];
    for (const w of vocab) {
      const c = state.srs[w.id];
      if (!c) { fresh.push(w); continue; }
      if (c.due <= now) seen.push({ w, due: c.due });
    }
    seen.sort((a, b) => a.due - b.due);
    const ordered = seen.map(s => s.w).concat(fresh);
    return typeof limit === 'number' ? ordered.slice(0, limit) : ordered;
  }

  function countDue(vocab) {
    const now = Date.now();
    let due = 0, fresh = 0;
    for (const w of vocab) {
      const c = state.srs[w.id];
      if (!c) fresh++;
      else if (c.due <= now) due++;
    }
    return { due, fresh };
  }

  /* ---------------- Estatísticas ---------------- */
  function recordQuiz(mode, correct) {
    state.quiz.answered += 1;
    if (correct) state.quiz.correct += 1;
    const m = state.quiz.byMode[mode] || { answered: 0, correct: 0 };
    m.answered += 1;
    if (correct) m.correct += 1;
    state.quiz.byMode[mode] = m;
    markStudiedToday();
    save();
  }

  function recordTone(correct) {
    state.tones.answered += 1;
    if (correct) state.tones.correct += 1;
    markStudiedToday();
    save();
  }

  function recordMatch(correct) {
    state.match.answered += 1;
    if (correct) state.match.correct += 1;
    markStudiedToday();
    save();
  }

  function markStudiedToday() {
    const key = todayKey();
    state.daily[key] = (state.daily[key] || 0) + 1;
  }

  function todayKey(d = new Date()) {
    return d.toISOString().slice(0, 10);
  }

  function getStreak() {
    let streak = 0;
    const d = new Date();
    // Conta dias consecutivos (até hoje) com pelo menos uma atividade.
    while (state.daily[todayKey(d)]) {
      streak += 1;
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function knownCount(vocab) {
    let n = 0;
    for (const w of vocab) {
      if (state.srs[w.id] && state.srs[w.id].known) n++;
    }
    return n;
  }

  function studiedCount(vocab) {
    let n = 0;
    for (const w of vocab) if (state.srs[w.id]) n++;
    return n;
  }

  function quizAccuracy() {
    if (!state.quiz.answered) return 0;
    return Math.round((state.quiz.correct / state.quiz.answered) * 100);
  }

  function getState() { return state; }

  function reset() {
    state = defaults();
    flush();
  }

  function exportData() {
    return JSON.stringify(state, null, 2);
  }

  function importData(json) {
    const parsed = JSON.parse(json);
    state = deepMerge(defaults(), parsed);
    flush();
  }

  return {
    getSettings, setSetting,
    getCard, review, getDueCards, countDue,
    recordQuiz, recordTone, recordMatch,
    getStreak, knownCount, studiedCount, quizAccuracy,
    getState, reset, exportData, importData, flush,
  };
})();

window.Store = Store;

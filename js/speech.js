/* speech.js — Síntese de voz em chinês usando a Web Speech API. */

const Speech = (() => {
  let voices = [];
  let zhVoice = null;
  const supported = 'speechSynthesis' in window;

  function loadVoices() {
    if (!supported) return;
    voices = window.speechSynthesis.getVoices() || [];
    // Prefere uma voz chinesa (zh-CN). Cai para qualquer "zh".
    zhVoice =
      voices.find(v => /zh[-_]CN/i.test(v.lang)) ||
      voices.find(v => /^zh/i.test(v.lang)) ||
      null;
  }

  if (supported) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function speak(text, opts = {}) {
    if (!supported || !text) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN';
      if (zhVoice) u.voice = zhVoice;
      u.rate = opts.rate != null ? opts.rate : (window.Store ? Store.getSettings().ttsRate : 0.85);
      u.pitch = opts.pitch != null ? opts.pitch : 1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      console.warn('TTS falhou', e);
      return false;
    }
  }

  function hasChineseVoice() {
    return supported && !!zhVoice;
  }

  return { speak, supported, hasChineseVoice, loadVoices };
})();

window.Speech = Speech;

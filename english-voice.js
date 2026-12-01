(() => {
  // SpeechSynthesisVoice exposes name and locale, but has no gender field.
  const preferredVoices = [
    /^Google US English$/i,
    /^Samantha\b/i,
    /\b(Jenny|Aria|Michelle|Emma|Ava|Ana|Zira|Jessa|Sara|Nancy|Monica|Allison|Susan|Sandy|Joanna|Kendra|Kimberly|Salli|Serena|Tessa|Tiffany|Ivy|Ruth)\b/i,
    /\b(female|woman)\b/i,
  ];

  function speak(texts, status) {
    status.textContent = '';
    if (!('speechSynthesis' in window)) {
      status.textContent = 'В этом браузере озвучка недоступна.';
      return;
    }
    const synth = window.speechSynthesis;
    synth.cancel();
    const americanVoices = synth.getVoices().filter(voice => /^en[-_]US$/i.test(voice.lang));
    const femaleVoice = preferredVoices.map(pattern =>
      americanVoices.find(voice => pattern.test(voice.name)),
    ).find(Boolean);
    const voice = femaleVoice || americanVoices[0];
    if (!femaleVoice) {
      status.textContent = americanVoices.length
        ? 'Используется доступный американский голос устройства.'
        : 'Используется голос браузера. Американский голос можно добавить в настройках устройства.';
    }

    for (const text of texts) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      if (voice) utterance.voice = voice;
      utterance.onerror = event => {
        if (['canceled', 'interrupted'].includes(event.error)) return;
        status.textContent = 'Звук не воспроизвёлся. Проверь настройки звука и английский голос устройства.';
      };
      synth.speak(utterance);
    }
  }

  // Start loading the voice list before the first click in browsers that load it lazily.
  window.speechSynthesis?.getVoices();
  window.englishVoice = { speak };
})();

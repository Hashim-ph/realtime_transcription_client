export class LibreTranslateService {
  async translate(text, target = 'en') {
    const res = await fetch('https://libretranslate.de/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        q: text,
        target,
        format: 'text'
      })
    });

    const data = await res.json();
    return data.translatedText;
  }
}

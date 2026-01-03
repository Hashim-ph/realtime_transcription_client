import { useEffect, useState } from 'react';
import { createSpeechService } from '../service/speech';
import { createTranslateService } from '../service/translate';

export default function TranscriptPanel() {
  const [lang, setLang] = useState('hi-IN');
  const [original, setOriginal] = useState('');
  const [translated, setTranslated] = useState('');

  useEffect(() => {
    const speech = createSpeechService(lang);
    const translator = createTranslateService();

    speech.onResult(async text => {
      setOriginal(prev => prev + ' ' + text);

      const english = await translator.translate(text, 'en');
      setTranslated(prev => prev + ' ' + english);
    });

    speech.start();
    return () => speech.stop();
  }, [lang]);

  return (
    <div style={{ padding: 10 }}>
      <select value={lang} onChange={e => setLang(e.target.value)}>
        <option value="en-US">English</option>
        <option value="hi-IN">Hindi</option>
        <option value="ta-IN">Tamil</option>
        <option value="fr-FR">French</option>
      </select>

      <h4>Original</h4>
      <p>{original}</p>

      <h4>Translated (English)</h4>
      <p>{translated}</p>
    </div>
  );
}

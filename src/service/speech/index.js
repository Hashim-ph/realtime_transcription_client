import { FEATURES } from '../../config';
import { WebSpeechService } from './webSpeechService';

export function createSpeechService(lang) {
  switch (FEATURES.SPEECH_PROVIDER) {
    case 'WEB':
      return new WebSpeechService(lang);
    default:
      throw new Error('Speech provider not implemented');
  }
}

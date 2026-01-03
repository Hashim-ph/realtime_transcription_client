import { FEATURES } from '../../config';
import { LibreTranslateService } from './libreTranslate';

export function createTranslateService() {
  switch (FEATURES.TRANSLATE_PROVIDER) {
    case 'LIBRE':
      return new LibreTranslateService();
    default:
      throw new Error('Translate provider not implemented');
  }
}

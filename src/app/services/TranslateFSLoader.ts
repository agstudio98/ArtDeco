import { TranslateLoader } from '@ngx-translate/core';
import { Observable, from, of } from 'rxjs';
import { join } from 'path';
import { readFileSync } from 'fs';

export class TranslateFSLoader implements TranslateLoader {
  constructor(private prefix: string = 'public/assets/i18n/', private suffix: string = '.json') {}

  getTranslation(lang: string): Observable<any> {
    try {
      // In a modern Angular build, assets are in 'public'
      // During build/prerendering, we look in the project's public folder
      const path = join(process.cwd(), 'public', 'assets', 'i18n', `${lang}${this.suffix}`);
      const data = JSON.parse(readFileSync(path, 'utf8'));
      return of(data);
    } catch (e) {
      console.error(`Error loading translation file for ${lang}:`, e);
      return of({});
    }
  }
}

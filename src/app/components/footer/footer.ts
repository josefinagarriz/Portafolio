import { Component, computed } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { translations } from '../../data/translations';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  constructor(public language: LanguageService) {}

  t = computed(() =>
      translations[this.language.currentLanguage()]
  );

  changeLanguage(language: 'es' | 'en') {
    this.language.setLanguage(language);
  }

}



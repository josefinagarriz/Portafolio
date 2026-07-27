import { Component, computed } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { translations } from '../../data/translations';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
 constructor(public language: LanguageService) {}

  t = computed(() =>
      translations[this.language.currentLanguage()]
  );

  changeLanguage(language: 'es' | 'en') {
    this.language.setLanguage(language);
  }
}
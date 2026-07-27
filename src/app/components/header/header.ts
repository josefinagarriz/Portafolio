import { Component, computed } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { translations } from '../../data/translations';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  
  constructor(public language: LanguageService) {}

  t = computed(() =>
      translations[this.language.currentLanguage()]
  );

  changeLanguage(language: 'es' | 'en') {
    this.language.setLanguage(language);
  }

}

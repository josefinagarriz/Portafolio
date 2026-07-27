import { Component, computed } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { translations } from '../../data/translations';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  constructor(public language: LanguageService) {}

    t = computed(() =>
        translations[this.language.currentLanguage()]
    );

    changeLanguage(language: 'es' | 'en') {
      this.language.setLanguage(language);
    }

}

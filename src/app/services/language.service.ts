import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class LanguageService {

   currentLanguage = signal<'es' | 'en'>('es');

  setLanguage(language: 'es' | 'en') {
    this.currentLanguage.set(language);
  }

}
import { Component, computed } from '@angular/core';

import { LanguageService } from '../../services/language.service';
import { translations } from '../../data/translations';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  constructor(public language: LanguageService) {}

  t = computed(() =>
      translations[this.language.currentLanguage()]
  );

  changeLanguage(language: 'es' | 'en') {
    this.language.setLanguage(language);
  }

  projects=[
    {
      title: {es:'proyecto 1',
              en: 'project 1'},
      image: 'assets/images/IMG-20220118-WA0003.jpg',
      description: {es: 'Descripción del proyecto, qué problema resuelve, qué hace y cómo fue desarrollado. Tecnologías que uso',
                    en: 'Project description: what problem it solves, what it does, and how it was developed. Technologies used'},
      github: 'https://github.com/josefinagarriz/wikiAmerica',
      website: 'https://wikiamerica.netlify.app/',
      download: '',
      video: ''
    },
    {
      title: {es:'proyecto 2',
              en: 'project 2'},
      image: 'assets/images/mi wilchon.jpg',
      description: {es: 'Descripción del proyecto, qué problema resuelve, qué hace y cómo fue desarrollado. Tecnologías que uso',
                    en: 'Project description: what problem it solves, what it does, and how it was developed. Technologies used'},
      github: 'link al github',
      website: '',
      download: 'boton de descarga',
      video: 'link al video'
    },
    {
      title: {es:'proyecto 3',
              en: 'project 3'},
      image: 'assets/images/',
      description: {es: 'Descripción del proyecto, qué problema resuelve, qué hace y cómo fue desarrollado. Tecnologías que uso',
                    en: 'Project description: what problem it solves, what it does, and how it was developed. Technologies used'},
      github: 'link al github',
      website: 'link a la página',
      download: '',
      video: ''
    }
  ]



}




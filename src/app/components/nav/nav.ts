import { Component, inject } from '@angular/core';
import { LanguageService } from '../../i18n/language';

@Component({
  imports: [],
  selector: 'app-nav',
  styleUrl: './nav.css',
  templateUrl: './nav.html',
})
export class Nav {
  i18n = inject(LanguageService);
}
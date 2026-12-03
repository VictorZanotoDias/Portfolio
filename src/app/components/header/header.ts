import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language';

@Component({
  imports: [],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  i18n = inject(LanguageService);
  profile = PROFILE;
}
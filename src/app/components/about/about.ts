import { Component, inject } from '@angular/core';
import { SectionTitle } from '../section-title/section-title';
import { PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language';

@Component({
  imports: [SectionTitle],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  i18n = inject(LanguageService);
  profile = PROFILE;
}

import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/profile';
import { LanguageService } from '../../i18n/language';
import { SectionTitle } from '../section-title/section-title';

@Component({
  imports: [SectionTitle],
  selector: 'app-objective',
  styleUrl: './objective.css',
  templateUrl: './objective.html',
})
export class Objective {
  i18n = inject(LanguageService);
  profile = PROFILE;
}
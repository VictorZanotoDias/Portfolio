import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../../i18n/language';
import { Education } from '../../models/education';

@Component({
  imports: [DatePipe, UpperCasePipe],
  selector: 'app-education-card',
  styleUrl: './education-card.css',
  templateUrl: './education-card.html',
})
export class EducationCard {
  i18n = inject(LanguageService);
  education = input.required<Education>();
}
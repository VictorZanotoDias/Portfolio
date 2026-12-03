import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../../i18n/language';
import { UiKey } from '../../i18n/ui';

@Component({
  imports: [],
  selector: 'app-section-title',
  styleUrl: './section-title.css',
  templateUrl: './section-title.html',
})
export class SectionTitle {
  i18n = inject(LanguageService);
  titleKey = input.required<UiKey>();
}
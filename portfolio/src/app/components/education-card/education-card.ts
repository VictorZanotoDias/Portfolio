import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Education } from '../../models/education';

@Component({
  imports: [DatePipe, UpperCasePipe],
  selector: 'app-education-card',
  styleUrl: './education-card.css',
  templateUrl: './education-card.html',
})
export class EducationCard {
  education = input.required<Education>();
}
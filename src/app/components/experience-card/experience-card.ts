import { Component, computed, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Experience } from '../../models/experience';

@Component({
  imports: [DatePipe],
  selector: 'app-experience-card',
  styleUrl: './experience-card.css',
  templateUrl: './experience-card.html',
})
export class ExperienceCard {
  experience = input.required<Experience>();

  months = computed(() => {
    const { startDate, endDate } = this.experience();
    const start = new Date(`${startDate}T00:00:00`);
    const end = endDate ? new Date(`${endDate}T00:00:00`) : new Date();
    return (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  });
}

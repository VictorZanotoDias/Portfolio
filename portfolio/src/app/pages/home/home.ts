import { Component } from '@angular/core';
import { Objective } from '../../components/objective/objective';
import { About } from '../../components/about/about';
import { ExperienceCard } from '../../components/experience-card/experience-card';
import { EducationCard } from '../../components/education-card/education-card';
import { SectionTitle } from '../../components/section-title/section-title';
import { EDUCATION } from '../../data/education';
import { EXPERIENCES } from '../../data/experiences';

@Component({
  imports: [About, EducationCard, ExperienceCard, Objective, SectionTitle],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  experiences = EXPERIENCES;
  education = EDUCATION;
}

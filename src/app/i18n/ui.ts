import { Localized } from './types';

export const UI = {
  photoAlt: { pt: 'Foto de Victor Zanoto Dias', en: 'Photo of Victor Zanoto Dias' },
  sectionObjective: { pt: 'Objetivo', en: 'Objective' },
  sectionAbout: { pt: 'Sobre mim', en: 'About Me' },
  sectionExperiences: { pt: 'Experiências', en: 'Experiences' },
  sectionEducation: { pt: 'Formação', en: 'Education' },
  present: { pt: 'Presente', en: 'Present' },
  inProgress: { pt: 'Em andamento', en: 'In progress' },
  month: { pt: 'mês', en: 'month' },
  months: { pt: 'meses', en: 'months' },
  switchLanguage: { pt: 'Mudar para inglês', en: 'Switch to Portuguese' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;
import { both, Localized } from '../i18n/types';
import { Experience } from '../models/experience';

export const EXPERIENCES: Experience[] = [
  {
    id: 'monitor-pucpr',
    title: {
      pt: 'Monitor Acadêmico - Desenvolvimento Python',
      en: 'Teaching Assistant - Python Development',
    },
    place: {
      pt: 'Pontifícia Universidade Católica do Paraná (PUCPR) • Curitiba, PR',
      en: 'Pontifical Catholic University of Paraná (PUCPR) • Curitiba, PR',
    },
    startDate: '2026-01-01',
    endDate: null,
    description: {
      pt: 'Atuei como mentor de estudantes e desenvolvedores iniciantes, orientando em fundamentos de programação, boas práticas de desenvolvimento e resolução de problemas. (Texto de exemplo, substitua pelo seu.)',
      en: 'Served as a mentor for students and aspiring developers, providing guidance in programming fundamentals, software development practices, and problem-solving techniques. (Placeholder text, replace with yours.)',
    },
    tags: [
      { pt: 'Ensino', en: 'Teaching' },
      { pt: 'Mentoria', en: 'Mentoring' },
      { pt: 'Liderança', en: 'Leadership' },
      both('Python'),
    ],
  },
];
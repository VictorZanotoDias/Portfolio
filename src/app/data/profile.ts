import { Localized } from '../i18n/types';

export interface Profile {
  role: Localized;
  skills: string;
  objective: Localized;
  about: Localized[]; // one entry per paragraph
}

export const PROFILE: Profile = {
  role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
  skills: 'Python • HTML • CSS • JavaScript • TypeScript • Angular • React • Node.js • Git • SQL • PHP ',
  objective: {
    pt: 'Engenheiro de Software em formação, em busca de oportunidades para aplicar e ampliar minhas habilidades em desenvolvimento de software, resolução de problemas e design de sistemas.',
    en: 'Aspiring Software Engineer seeking opportunities to apply and expand my skills in software development, problem-solving, and system design.',
  },
  about: [
    {
      pt: 'Sou estudante de Engenharia de Software apaixonado por tecnologia e aprendizado contínuo. (Placeholder.)',
      en: 'I am a Software Engineering student passionate about technology and continuous learning. (Placeholder.)',
    },
    {
      pt: 'Ao longo dos meus projetos acadêmicos e estudos pessoais, desenvolvi habilidades em programação e trabalho em equipe. (Placeholder.)',
      en: 'Throughout my academic projects and personal studies, I have developed skills in programming and teamwork. (Placeholder.)',
    },
  ],
};
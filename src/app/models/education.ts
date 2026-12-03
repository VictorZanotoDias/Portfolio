import { Localized } from '../i18n/types';

export interface Education {
  id: string;
  institution: string;
  course: Localized;
  startDate: string;       // ISO 8601 date string
  endDate: string | null;  // ISO 8601 date string or null for ongoing education
}
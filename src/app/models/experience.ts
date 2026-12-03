import { Localized } from '../i18n/types';

export interface Experience {
  id: string;
  title: Localized;
  place: Localized;
  startDate: string;      // ISO 8601 date string
  endDate: string | null; // ISO 8601 date string or null for ongoing experiences
  description: Localized;
  tags: Localized[];
}
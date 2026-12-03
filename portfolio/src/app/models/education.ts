export interface Education {
  id: string;
  institution: string;
  course: string;
  startDate: string;      // ISO format: '2026-01-01'
  endDate: string | null; // null = still ongoing
}   
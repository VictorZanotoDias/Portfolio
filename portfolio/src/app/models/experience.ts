export interface Experience {
  id: string;
  title: string;
  place: string;
  startDate: string;       // ISO format: '2026-01-01'
  endDate: string | null;  // null = still ongoing
  description: string;
  tags: string[];
}
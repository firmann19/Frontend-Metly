export interface WorkingHours {
  [key: string]: { start: string; end: string };
}

export interface Organizer {
  id: number;
  name: string;
  email: string;
  timezone: string;
  workingHours: WorkingHours;
  meetingDuration: number;
  bufferMinutes: number;
  minNoticeMinutes: number;
  blackoutDates?: Record<string, string>;
}

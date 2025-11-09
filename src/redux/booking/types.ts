export type BookingStatus = "CONFIRMED" | "CANCELED" | "RESCHEDULED";

export interface Booking {
  id: number;
  organizerId: number;
  inviteeName: string;
  inviteeEmail: string;
  startTime: string;
  endTime: string;
  status: BookingStatus;
}

export const BOOKING_STATUSES = [
  "pending",
  "accepted",
  "rejected",
  "completed",
  "cancelled",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const STATUS_LABELS: Record<BookingStatus, string> = {
  pending: "На чекање",
  accepted: "Прифатена",
  rejected: "Одбиена",
  completed: "Завршена",
  cancelled: "Откажана",
};

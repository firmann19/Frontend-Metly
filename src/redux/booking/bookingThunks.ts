import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Booking } from "./types";

export const fetchAllBookings = createAsyncThunk<Booking[]>(
  "booking/fetchAll",
  async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/bookings`);
    if (!res.ok) throw new Error("Failed to fetch all bookings");
    return res.json();
  }
);

export const createBooking = createAsyncThunk<Booking, Partial<Booking>>(
  "booking/create",
  async (data) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/bookings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create booking");
    return res.json();
  }
);

export const cancelBooking = createAsyncThunk<Booking, number>(
  "booking/cancel",
  async (id) => {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/bookings/cancel/${id}`,
      {
        method: "PATCH",
      }
    );
    if (!res.ok) throw new Error("Failed to cancel booking");
    return res.json();
  }
);

export const rescheduleBooking = createAsyncThunk<
  Booking,
  { id: number; startTime: string; endTime: string }
>("booking/reschedule", async ({ id, startTime, endTime }) => {
  const res = await fetch(
    `${import.meta.env.VITE_API_URL}/bookings/reschedule/${id}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ startTime, endTime }),
    }
  );
  if (!res.ok) throw new Error("Failed to reschedule booking");
  return res.json();
});

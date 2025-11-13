import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Booking } from "./types";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchAllBookings = createAsyncThunk<Booking[]>(
  "booking/fetchAll",
  async () => {
    try {
      const res = await axios.get<Booking[]>(`${API_URL}/bookings`);
      return res.data;
    } catch (error) {
      console.error("Fetch all bookings failed:", error);
      throw new Error("Failed to fetch all bookings");
    }
  }
);

export const createBooking = createAsyncThunk<Booking, Partial<Booking>>(
  "booking/create",
  async (data) => {
    try {
      const res = await axios.post<Booking>(`${API_URL}/bookings`, data, {
        headers: { "Content-Type": "application/json" },
      });
      return res.data;
    } catch (error) {
      console.error("Create bookings failed:", error);
      throw new Error("Failed to create booking");
    }
  }
);

export const cancelBooking = createAsyncThunk<Booking, number>(
  "booking/cancel",
  async (id) => {
    try {
      const res = await axios.patch<Booking>(
        `${API_URL}/bookings/cancel/${id}`
      );
      return res.data;
    } catch (error) {
      console.error("Cancel bookings failed:", error);
      throw new Error("Failed to cancel booking");
    }
  }
);

export const rescheduleBooking = createAsyncThunk<
  Booking,
  { id: number; startTime: string; endTime: string }
>("booking/reschedule", async ({ id, startTime, endTime }) => {
  try {
    const res = await axios.patch<Booking>(
      `${API_URL}/bookings/reschedule/${id}`,
      { startTime, endTime },
      { headers: { "Content-Type": "application/json" } }
    );
    return res.data;
  } catch (error) {
    console.error("Reschedule bookings failed:", error);
    throw new Error("Failed to reschedule booking");
  }
});

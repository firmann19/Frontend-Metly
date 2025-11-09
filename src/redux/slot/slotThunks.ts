import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Slot } from "./types";

interface GetSlotsParams {
  organizerId: number;
  from: string;
  to: string;
}

export const fetchAvailableSlots = createAsyncThunk<Slot[], GetSlotsParams>(
  "slot/fetchAvailable",
  async ({ organizerId, from, to }) => {
    const query = new URLSearchParams({
      organizerId: organizerId.toString(),
      from,
      to,
    }).toString();
    const res = await fetch(`${import.meta.env.VITE_API_URL}/slots?${query}`);
    if (!res.ok) throw new Error("Failed to fetch available slots");
    return res.json();
  }
);

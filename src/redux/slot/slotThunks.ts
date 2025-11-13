import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Slot } from "./types";

interface GetSlotsParams {
  organizerId: number;
  from: string;
  to: string;
}

const API_URL = import.meta.env.VITE_API_URL;

export const fetchAvailableSlots = createAsyncThunk<Slot[], GetSlotsParams>(
  "slot/fetchAvailable",
  async ({ organizerId, from, to }) => {
    try {
      const res = await axios.get<Slot[]>(`${API_URL}/slots`, {
        params: { organizerId, from, to },
      });
      return res.data;
    } catch (error) {
      console.error("Fetch available slots failed:", error);
      throw new Error("Failed to fetch available slots");
    }
  }
);

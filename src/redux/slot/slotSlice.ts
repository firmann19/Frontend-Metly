import { createSlice } from "@reduxjs/toolkit";
import type { Slot } from "./types";
import { fetchAvailableSlots } from "./slotThunks";

interface SlotState {
  list: Slot[];
  loading: boolean;
  error: string | null;
}

const initialState: SlotState = {
  list: [],
  loading: false,
  error: null,
};

const slotSlice = createSlice({
  name: "slot",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAvailableSlots.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.list = [];
      })
      .addCase(fetchAvailableSlots.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAvailableSlots.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch slots";
      });
  },
});

export default slotSlice.reducer;

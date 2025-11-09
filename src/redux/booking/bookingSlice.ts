import { createSlice } from "@reduxjs/toolkit";
import type { Booking } from "./types";
import {
  createBooking,
  cancelBooking,
  rescheduleBooking,
  fetchAllBookings,
} from "./bookingThunks";

interface BookingState {
  list: Booking[];
  loading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  list: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch bookings
      .addCase(fetchAllBookings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchAllBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch all bookings";
      })

      // create booking
      .addCase(createBooking.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.error = action.error.message || "Failed to create booking";
      })

      // cancel booking
      .addCase(cancelBooking.fulfilled, (state, action) => {
        const index = state.list.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(cancelBooking.rejected, (state, action) => {
        state.error = action.error.message || "Failed to cancel booking";
      })

      // reschedule booking
      .addCase(rescheduleBooking.fulfilled, (state, action) => {
        const index = state.list.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(rescheduleBooking.rejected, (state, action) => {
        state.error = action.error.message || "Failed to reschedule booking";
      });
  },
});

export default bookingSlice.reducer;

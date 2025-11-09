import { createSlice } from "@reduxjs/toolkit";
import type { Organizer } from "./types";
import {
  fetchOrganizers,
  createOrganizer,
  updateOrganizer,
  deleteOrganizer,
} from "./organizerThunks";

interface OrganizerState {
  list: Organizer[];
  loading: boolean;
  error: string | null;
}

const initialState: OrganizerState = {
  list: [],
  loading: false,
  error: null,
};

const organizerSlice = createSlice({
  name: "organizer",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchOrganizers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrganizers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchOrganizers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch organizers";
      })

      // create
      .addCase(createOrganizer.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(createOrganizer.rejected, (state, action) => {
        state.error = action.error.message || "Failed to create organizer";
      })

      // update
      .addCase(updateOrganizer.fulfilled, (state, action) => {
        const index = state.list.findIndex((o) => o.id === action.payload.id);
        if (index !== -1) state.list[index] = action.payload;
      })
      .addCase(updateOrganizer.rejected, (state, action) => {
        state.error = action.error.message || "Failed to update organizer";
      })

      // delete
      .addCase(deleteOrganizer.fulfilled, (state, action) => {
        state.list = state.list.filter((o) => o.id !== action.payload);
      })
      .addCase(deleteOrganizer.rejected, (state, action) => {
        state.error = action.error.message || "Failed to delete organizer";
      });
  },
});

export default organizerSlice.reducer;

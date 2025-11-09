import { configureStore } from "@reduxjs/toolkit";
import organizerReducer from "../redux/organizer/organizerSlice";
import bookingReducer from "../redux/booking/bookingSlice";
import slotReducer from "../redux/slot/slotSlice";

export const store = configureStore({
  reducer: {
    organizer: organizerReducer,
    booking: bookingReducer,
    slot: slotReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

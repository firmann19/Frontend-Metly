import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchAllBookings } from "@/redux/booking/bookingThunks";
import BookingList from "../components/BookingList";

const OrganizerDashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const { list: bookings, loading } = useAppSelector((state) => state.booking);

  useEffect(() => {
    dispatch(fetchAllBookings());

    const interval = setInterval(() => {
      dispatch(fetchAllBookings());
    }, 5000);

    return () => clearInterval(interval);
  }, [dispatch]);

  if (loading && bookings.length === 0) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-xl text-center font-bold mb-4">All Bookings</h1>
      <BookingList bookings={bookings} />
    </div>
  );
};

export default OrganizerDashboard;

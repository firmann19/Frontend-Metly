import React, { useState } from "react";
import { useParams } from "react-router-dom";
import SlotList from "../components/SlotList";
import BookingForm from "../components/BookingForm";
import type { Slot } from "../redux/slot/types";

const BookingPage: React.FC = () => {
  const { organizerId: organizerIdParam } = useParams<{
    organizerId: string;
  }>();
  const organizerId = organizerIdParam ? Number(organizerIdParam) : null;
  const from = new Date().toISOString();
  const to = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString();

  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  if (!organizerId) return <p className="text-red-500">Invalid organizer ID</p>;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Book a Meeting</h1>
        <p className="text-gray-500">
          Choose a time slot and complete your booking details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left side — Slot list */}
        <div className="lg:col-span-2">
          <SlotList
            organizerId={organizerId}
            from={from}
            to={to}
            onSelectSlot={setSelectedSlot}
          />
        </div>

        {/* Right side — Booking form */}
        <div className="flex justify-center lg:justify-start">
          {selectedSlot ? (
            <div className="w-full max-w-md bg-white shadow-md rounded-xl p-6 border h-fit">
              <h2 className="text-lg font-semibold mb-4 text-center">
                Confirm Booking
              </h2>
              <BookingForm
                organizerId={organizerId}
                selectedSlot={selectedSlot}
                onSuccess={() => setSelectedSlot(null)}
              />
            </div>
          ) : (
            <div className="text-gray-400 text-center border border-dashed rounded-xl p-6 h-fit">
              <p>Select a slot to book</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;

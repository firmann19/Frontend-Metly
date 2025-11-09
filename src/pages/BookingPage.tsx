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
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-xl text-center font-bold mb-4">Book a Meeting</h1>

      <SlotList
        organizerId={organizerId}
        from={from}
        to={to}
        onSelectSlot={setSelectedSlot}
      />

      {selectedSlot && (
        <div className="mt-4">
          <BookingForm
            organizerId={organizerId}
            selectedSlot={selectedSlot}
            onSuccess={() => setSelectedSlot(null)}
          />
        </div>
      )}
    </div>
  );
};

export default BookingPage;

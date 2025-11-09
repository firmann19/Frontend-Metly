import React, { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { createBooking } from "../redux/booking/bookingThunks";
import type { Slot } from "../redux/slot/types";

interface BookingFormProps {
  organizerId: number;
  selectedSlot: Slot | null;
  onSuccess?: () => void;
}

const BookingForm: React.FC<BookingFormProps> = ({
  organizerId,
  selectedSlot,
  onSuccess,
}) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot) {
      setError("Please select a slot first");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await dispatch(
        createBooking({
          organizerId,
          inviteeName: name,
          inviteeEmail: email,
          startTime: selectedSlot.start,
          endTime: selectedSlot.end,
        })
      ).unwrap();

      setSuccessMsg("Booking confirmed!");
      setName("");
      setEmail("");
      if (onSuccess) onSuccess();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to book slot");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      {error && <p className="text-red-500">{error}</p>}
      {successMsg && <p className="text-green-500">{successMsg}</p>}
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="p-2 border rounded"
        required
      />
      <input
        type="email"
        placeholder="Your Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="p-2 border rounded"
        required
      />
      <button
        type="submit"
        disabled={loading || !selectedSlot}
        className="p-2 bg-blue-500 text-white rounded disabled:opacity-50"
      >
        {loading ? "Booking..." : "Book Slot"}
      </button>
    </form>
  );
};

export default BookingForm;

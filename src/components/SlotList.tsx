import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchAvailableSlots } from "../redux/slot/slotThunks";
import type { Slot } from "../redux/slot/types";

interface SlotListProps {
  organizerId: number;
  from: string;
  to: string;
  onSelectSlot: (slot: Slot) => void;
}

const SlotList: React.FC<SlotListProps> = ({
  organizerId,
  from,
  to,
  onSelectSlot,
}) => {
  const dispatch = useAppDispatch();
  const { list: slots, loading, error } = useAppSelector((state) => state.slot);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  useEffect(() => {
    dispatch(fetchAvailableSlots({ organizerId, from, to }));
  }, [dispatch, organizerId, from, to]);

  if (loading) return <p>Loading available slots...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!slots.length) return <p>No available slots.</p>;

  return (
    <div className="grid grid-cols-2 gap-2">
      {slots.map((slot) => {
        const isSelected =
          selectedSlot?.start === slot.start && selectedSlot?.end === slot.end;
        return (
          <button
            key={slot.start}
            onClick={() => {
              setSelectedSlot(slot);
              onSelectSlot(slot);
            }}
            className={`p-2 border rounded ${
              isSelected ? "bg-blue-500 text-white" : "bg-white"
            }`}
          >
            {new Date(slot.start).toLocaleString()} -{" "}
            {new Date(slot.end).toLocaleTimeString()}
          </button>
        );
      })}
    </div>
  );
};

export default SlotList;

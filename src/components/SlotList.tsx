import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchAvailableSlots } from "../redux/slot/slotThunks";
import type { Slot } from "../redux/slot/types";
import { Loader2, CalendarClock, Check } from "lucide-react";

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

  if (loading)
    return (
      <div className="flex justify-center items-center py-6 text-gray-600">
        <Loader2 className="animate-spin mr-2" /> Loading available slots...
      </div>
    );

  if (error) return <p className="text-red-500 text-center py-4">{error}</p>;

  if (!slots.length)
    return (
      <div className="text-center text-gray-500 py-4">
        <CalendarClock className="mx-auto mb-2 text-gray-400" size={24} />
        No available slots for this period.
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3 w-full max-w-6xl mx-auto">
      {slots.map((slot) => {
        const isSelected =
          selectedSlot?.start === slot.start && selectedSlot?.end === slot.end;

        const start = new Date(slot.start);
        const end = new Date(slot.end);

        const formattedDate = start.toLocaleDateString(undefined, {
          weekday: "short",
          month: "short",
          day: "numeric",
        });
        const formattedTime = `${start.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })} - ${end.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}`;

        return (
          <button
            key={slot.start}
            onClick={() => {
              setSelectedSlot(slot);
              onSelectSlot(slot);
            }}
            className={`flex flex-col items-start w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 shadow-sm hover:shadow-md ${
              isSelected
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 hover:bg-blue-50"
            }`}
          >
            <p className="font-medium text-base">{formattedDate}</p>
            <p className="text-sm opacity-80">{formattedTime}</p>
            {isSelected && (
              <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-blue-100">
                <Check className="h-3 w-3" />
                <span>Selected</span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default SlotList;

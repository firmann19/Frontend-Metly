import React, { useState } from "react";
import type { Booking } from "../redux/booking/types";
import { useAppDispatch } from "../app/hooks";
import {
  cancelBooking,
  rescheduleBooking,
} from "../redux/booking/bookingThunks";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface BookingListProps {
  bookings: Booking[];
  onAfterAction?: () => void;
}

const BookingList: React.FC<BookingListProps> = ({
  bookings,
  onAfterAction,
}) => {
  const dispatch = useAppDispatch();

  // Modal state
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [newStart, setNewStart] = useState("");
  const [newEnd, setNewEnd] = useState("");

  const handleCancel = async (id: number) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      await dispatch(cancelBooking(id));
      onAfterAction?.();
    }
  };

  const handleRescheduleClick = (id: number) => {
    setSelectedId(id);
    setOpen(true);
  };

  const handleRescheduleSubmit = async () => {
    if (!selectedId || !newStart || !newEnd) return;
    await dispatch(
      rescheduleBooking({
        id: selectedId,
        startTime: new Date(newStart).toISOString(),
        endTime: new Date(newEnd).toISOString(),
      })
    );
    setOpen(false);
    setNewStart("");
    setNewEnd("");
    onAfterAction?.();
  };

  return (
    <>
      {/* Table */}
      <table className="table-auto border-collapse border border-gray-300 w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Invitee</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Start</th>
            <th className="border p-2">End</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => (
            <tr key={b.id}>
              <td className="border p-2">{b.inviteeName}</td>
              <td className="border p-2">{b.inviteeEmail}</td>
              <td className="border p-2">
                {new Date(b.startTime).toLocaleString()}
              </td>
              <td className="border p-2">
                {new Date(b.endTime).toLocaleString()}
              </td>
              <td className="border p-2">{b.status}</td>
              <td className="border p-2 flex gap-2">
                {b.status !== "CANCELED" && (
                  <>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleCancel(b.id)}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRescheduleClick(b.id)}
                    >
                      Reschedule
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reschedule Booking</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4 mt-2">
            <div>
              <label className="text-sm font-medium">New Start Time</label>
              <Input
                type="datetime-local"
                value={newStart}
                onChange={(e) => setNewStart(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">New End Time</label>
              <Input
                type="datetime-local"
                value={newEnd}
                onChange={(e) => setNewEnd(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="mt-4">
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRescheduleSubmit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BookingList;

import React, { useState } from "react";
import { useAppDispatch } from "../app/hooks";
import { createOrganizer } from "../redux/organizer/organizerThunks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

type Day =
  | "monday"
  | "tuesday"
  | "wednesday"
  | "thursday"
  | "friday"
  | "saturday"
  | "sunday";

interface WorkingHoursDay {
  start: string;
  end: string;
}

interface BlackoutDate {
  date: string;
  reason: string;
}

interface OrganizerPayload {
  name: string;
  email: string;
  timezone: string;
  meetingDuration: number;
  bufferMinutes: number;
  minNoticeMinutes: number;
  workingHours: Record<Day, WorkingHoursDay>;
  blackoutDates: Record<string, string>;
}

interface OrganizerFormProps {
  onSuccess?: () => void;
}

const days: Day[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const OrganizerForm: React.FC<OrganizerFormProps> = ({ onSuccess }) => {
  const dispatch = useAppDispatch();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [timezone, setTimezone] = useState("Asia/Jakarta");
  const [meetingDuration, setMeetingDuration] = useState(30);
  const [bufferMinutes, setBufferMinutes] = useState(10);
  const [minNoticeMinutes, setMinNoticeMinutes] = useState(60);

  const [workingHours, setWorkingHours] = useState<
    Partial<Record<Day, WorkingHoursDay>>
  >({
    monday: { start: "09:00", end: "17:00" },
    tuesday: { start: "09:00", end: "17:00" },
  });

  const [blackoutDates, setBlackoutDates] = useState<BlackoutDate[]>([]);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleWorkingHourChange = (
    day: Day,
    field: keyof WorkingHoursDay,
    value: string
  ) => {
    setWorkingHours((prev) => ({
      ...prev,
      [day]: { ...prev[day], [field]: value } as WorkingHoursDay,
    }));
  };

  const addBlackoutDate = () => {
    setBlackoutDates((prev) => [...prev, { date: "", reason: "" }]);
  };

  const removeBlackoutDate = (index: number) => {
    setBlackoutDates((prev) => prev.filter((_, i) => i !== index));
  };

  const updateBlackoutDate = (
    index: number,
    field: keyof BlackoutDate,
    value: string
  ) => {
    setBlackoutDates((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const blackoutObj: Record<string, string> = {};
      blackoutDates.forEach(({ date, reason }) => {
        if (date) blackoutObj[date] = reason || "Holiday";
      });

      const payload: OrganizerPayload = {
        name,
        email,
        timezone,
        meetingDuration,
        bufferMinutes,
        minNoticeMinutes,
        workingHours: workingHours as Record<Day, WorkingHoursDay>,
        blackoutDates: blackoutObj,
      };

      await dispatch(createOrganizer(payload)).unwrap();
      setMessage("Organizer created successfully!");
      if (onSuccess) onSuccess();
      setName("");
      setEmail("");
    } catch (err) {
      if (err instanceof Error) {
        setMessage(`${err.message}`);
      } else {
        setMessage("Failed to create organizer");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto mt-6">
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {message && (
            <p
              className={`text-sm ${
                message.startsWith("✅") ? "text-green-600" : "text-red-500"
              }`}
            >
              {message}
            </p>
          )}

          <div>
            <Label>Name</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="John Doe"
              className="mt-2"
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="john@example.com"
              className="mt-2"
            />
          </div>

          <div>
            <Label>Timezone</Label>
            <Input
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="mt-2"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label>Meeting Duration (min)</Label>
              <Input
                type="number"
                value={meetingDuration}
                onChange={(e) => setMeetingDuration(Number(e.target.value))}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Buffer (min)</Label>
              <Input
                type="number"
                value={bufferMinutes}
                onChange={(e) => setBufferMinutes(Number(e.target.value))}
                className="mt-2"
              />
            </div>
            <div>
              <Label>Min Notice (min)</Label>
              <Input
                type="number"
                value={minNoticeMinutes}
                onChange={(e) => setMinNoticeMinutes(Number(e.target.value))}
                className="mt-2"
              />
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Working Hours</h3>
            <div className="flex flex-col gap-2">
              {days.map((day) => (
                <div key={day} className="flex items-center gap-2">
                  <Label className="capitalize w-24">{day}</Label>
                  <Input
                    type="time"
                    value={workingHours[day]?.start || ""}
                    onChange={(e) =>
                      handleWorkingHourChange(day, "start", e.target.value)
                    }
                    className="w-32"
                  />
                  <span>-</span>
                  <Input
                    type="time"
                    value={workingHours[day]?.end || ""}
                    onChange={(e) =>
                      handleWorkingHourChange(day, "end", e.target.value)
                    }
                    className="w-32"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4">
            <h3 className="font-semibold mb-2">Blackout Dates</h3>
            {blackoutDates.map((b, i) => (
              <div key={i} className="flex items-center gap-2 mb-1">
                <Input
                  type="date"
                  value={b.date}
                  onChange={(e) =>
                    updateBlackoutDate(i, "date", e.target.value)
                  }
                  className="w-40"
                />
                <Input
                  type="text"
                  placeholder="Reason"
                  value={b.reason}
                  onChange={(e) =>
                    updateBlackoutDate(i, "reason", e.target.value)
                  }
                />
                <Button
                  type="button"
                  variant="destructive"
                  onClick={() => removeBlackoutDate(i)}
                >
                  ✕
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="secondary"
              onClick={addBlackoutDate}
              className="mt-2"
            >
              + Add Date
            </Button>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="mt-4 bg-blue-600 text-white"
          >
            {loading ? "Creating..." : "Create Organizer"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default OrganizerForm;

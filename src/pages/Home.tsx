"use client";

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CalendarCheck2, UserCog, Clock } from "lucide-react";

type Role = "invitee" | "organizer";

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role>("invitee");

  useEffect(() => {
    const updateRole = () => {
      const storedRole = (localStorage.getItem("role") as Role) || "invitee";
      setRole(storedRole);
    };

    window.addEventListener("role-change", updateRole);

    updateRole();

    return () => window.removeEventListener("role-change", updateRole);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 bg-linier-to-b from-blue-50 to-white">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome to <span className="text-blue-600">Metly Scheduler</span>
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          Effortlessly schedule meetings and manage your availability. Whether
          you’re an <strong>Invitee</strong> booking a slot or an{" "}
          <strong>Organizer</strong> managing your schedule. simple.
        </p>
      </div>

      <div className="w-full max-w-md">
        {role === "invitee" ? (
          <Card className="shadow-md hover:shadow-lg transition-all duration-200 border-blue-100">
            <CardHeader>
              <div className="flex items-center gap-2 text-blue-600">
                <CalendarCheck2 className="w-6 h-6" />
                <CardTitle>Book a Slot</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                Browse available meeting times and reserve your preferred slot
                with just a few clicks.
              </p>
              <Button
                onClick={() => navigate("/booking")}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Book Now
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card className="shadow-md hover:shadow-lg transition-all duration-200 border-blue-100">
            <CardHeader>
              <div className="flex items-center gap-2 text-blue-600">
                <UserCog className="w-6 h-6" />
                <CardTitle>Organizer Dashboard</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">
                View and manage all upcoming bookings directly from your
                dashboard.
              </p>
              <Button
                onClick={() => navigate("/organizer/dashboard")}
                variant="outline"
              >
                Open Dashboard
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="mt-16 text-sm text-gray-400 flex items-center gap-2">
        <Clock className="w-4 h-4" />
        <p>Timezones handled automatically — stay in sync anywhere 🌍</p>
      </div>
    </div>
  );
};

export default Home;

import React, { useState, useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";

interface LayoutProps {
  children: ReactNode;
}

type Role = "invitee" | "organizer";

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const [role, setRole] = useState<Role>("invitee");

  useEffect(() => {
    const savedRole = localStorage.getItem("role") as Role;
    if (savedRole) setRole(savedRole);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Metly Scheduler</h1>

        <nav className="flex gap-4">
          <Link
            to="/"
            className={`hover:underline ${
              location.pathname === "/" ? "underline" : ""
            }`}
          >
            Home
          </Link>

          {role === "invitee" && (
            <Link
              to="/booking"
              className={`hover:underline ${
                location.pathname.startsWith("/booking") ? "underline" : ""
              }`}
            >
              Book Slot
            </Link>
          )}

          {role === "organizer" && (
            <>
              <Link
                to="/organizer/dashboard"
                className={`hover:underline ${
                  location.pathname === "/organizer/dashboard"
                    ? "underline"
                    : ""
                }`}
              >
                Dashboard
              </Link>

              <Link
                to="/organizer/create"
                className={`hover:underline ${
                  location.pathname === "/organizer/create" ? "underline" : ""
                }`}
              >
                Create Organizer
              </Link>
            </>
          )}
        </nav>

        <div>
          <select
            value={role}
            onChange={(e) => {
              const newRole = e.target.value as Role;
              setRole(newRole);
              localStorage.setItem("role", newRole);
              window.dispatchEvent(new Event("role-change"));
            }}
            className="text-black p-1 rounded"
          >
            <option value="invitee">Invitee</option>
            <option value="organizer">Organizer</option>
          </select>
        </div>
      </header>

      <main className="flex-1 p-4">
        {role === "organizer" && location.pathname.startsWith("/booking") && (
          <p className="text-red-500 font-medium">
            Organizer cannot book a slot. Please switch to Invitee role.
          </p>
        )}

        {role === "invitee" && location.pathname.startsWith("/organizer") && (
          <p className="text-red-500 font-medium">
            Invitee cannot access Organizer pages.
          </p>
        )}

        {children}
      </main>

      <footer className="bg-gray-200 text-center p-4">
        © {new Date().getFullYear()} Metly Scheduler
      </footer>
    </div>
  );
};

export default Layout;

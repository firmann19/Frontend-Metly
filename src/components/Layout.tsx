import React, { useState, useEffect, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  CalendarDays,
  LayoutDashboard,
  PlusCircle,
  Home,
  User,
} from "lucide-react";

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
    <div className="min-h-screen flex flex-col bg-gray-50">
      <header className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
        <Link to="/" className="flex items-center gap-2 hover:opacity-90">
          <CalendarDays className="h-6 w-6" />
          <h1 className="text-xl font-bold tracking-tight">Metly Scheduler</h1>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm font-medium">
          <NavLink to="/" current={location.pathname === "/"}>
            <Home className="h-4 w-4" />
            Home
          </NavLink>

          {role === "invitee" && (
            <NavLink
              to="/booking"
              current={location.pathname.startsWith("/booking")}
            >
              <CalendarDays className="h-4 w-4" />
              Book Slot
            </NavLink>
          )}

          {role === "organizer" && (
            <>
              <NavLink
                to="/organizer/dashboard"
                current={location.pathname === "/organizer/dashboard"}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </NavLink>

              <NavLink
                to="/organizer/create"
                current={location.pathname === "/organizer/create"}
              >
                <PlusCircle className="h-4 w-4" />
                Create Organizer
              </NavLink>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-white/80" />
          <select
            value={role}
            onChange={(e) => {
              const newRole = e.target.value as Role;
              setRole(newRole);
              localStorage.setItem("role", newRole);
              window.dispatchEvent(new Event("role-change"));
            }}
            className="bg-white text-gray-800 text-sm font-medium px-2 py-1 rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          >
            <option value="invitee">Invitee</option>
            <option value="organizer">Organizer</option>
          </select>
        </div>
      </header>

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-6">
        {role === "organizer" && location.pathname.startsWith("/booking") && (
          <Alert message="Organizer cannot book a slot. Please switch to Invitee role." />
        )}

        {role === "invitee" && location.pathname.startsWith("/organizer") && (
          <Alert message="Invitee cannot access Organizer pages." />
        )}

        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 text-center text-sm text-gray-500 py-4">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">Metly Scheduler</span>. All rights
        reserved.
      </footer>
    </div>
  );
};

const NavLink: React.FC<{
  to: string;
  current: boolean;
  children: ReactNode;
}> = ({ to, current, children }) => (
  <Link
    to={to}
    className={`flex items-center gap-1 transition-colors ${
      current
        ? "text-blue-100 border-b-2 border-blue-100"
        : "text-white/90 hover:text-white"
    }`}
  >
    {children}
  </Link>
);

const Alert: React.FC<{ message: string }> = ({ message }) => (
  <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-md">
    {message}
  </div>
);

export default Layout;

import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";

import BookingPage from "./pages/BookingPage";
import OrganizerCreate from "./pages/OrganizerCreate";
import OrganizerDashboard from "./pages/OrganizerDashboard";
import Home from "./pages/Home";
import BookingSelector from "./pages/BookingSelector";

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        {/* Invitee Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/booking" element={<BookingSelector />} />
        <Route path="/booking/:organizerId" element={<BookingPage />} />

        {/* Organizer Pages */}
        <Route path="/organizer/create" element={<OrganizerCreate />} />
        <Route path="/organizer/dashboard" element={<OrganizerDashboard />} />
      </Routes>
    </Layout>
  );
};

export default App;

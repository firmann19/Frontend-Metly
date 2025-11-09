import React from "react";
import OrganizerForm from "../components/OrganizerForm";

const OrganizerCreate: React.FC = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl text-center font-bold mb-4">Create Organizer</h1>
      <OrganizerForm onSuccess={() => alert("Organizer created!")} />
    </div>
  );
};

export default OrganizerCreate;

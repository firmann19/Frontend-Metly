import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { fetchOrganizers } from "../redux/organizer/organizerThunks";

const BookingSelector: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    list: organizers,
    loading,
    error,
  } = useAppSelector((state) => state.organizer);

  useEffect(() => {
    if (organizers.length === 0) {
      dispatch(fetchOrganizers());
    }
  }, [dispatch, organizers.length]);

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-500">Loading organizers...</p>
    );

  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="max-w-sm mx-auto mt-10 p-4 border rounded-lg shadow">
      <h2 className="text-lg font-semibold mb-2 text-center">
        Select an Organizer
      </h2>
      <p className="text-sm text-gray-600 mb-4 text-center">
        Choose an organizer below to book a meeting.
      </p>

      <div className="flex flex-col gap-2">
        {organizers.length > 0 ? (
          organizers.map((org) => (
            <button
              key={org.id}
              onClick={() => navigate(`/booking/${org.id}`)}
              className="p-2 border rounded hover:bg-blue-600 hover:text-white transition"
            >
              {org.name}
            </button>
          ))
        ) : (
          <p className="text-gray-500 text-center">No organizers found.</p>
        )}
      </div>
    </div>
  );
};

export default BookingSelector;

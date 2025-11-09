import { createAsyncThunk } from "@reduxjs/toolkit";
import type { Organizer } from "./types";

export const fetchOrganizers = createAsyncThunk<Organizer[]>(
  "organizer/fetchAll",
  async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/organizers`);
    if (!res.ok) throw new Error("Failed to fetch organizers");
    return res.json();
  }
);

export const createOrganizer = createAsyncThunk<Organizer, Partial<Organizer>>(
  "organizer/create",
  async (data) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/organizers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create organizer");
    return res.json();
  }
);

export const updateOrganizer = createAsyncThunk<
  Organizer,
  { id: number; data: Partial<Organizer> }
>("organizer/update", async ({ id, data }) => {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/organizers/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update organizer");
  return res.json();
});

export const deleteOrganizer = createAsyncThunk<number, number>(
  "organizer/delete",
  async (id) => {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/organizers/${id}`,
      {
        method: "DELETE",
      }
    );
    if (!res.ok) throw new Error("Failed to delete organizer");
    return id;
  }
);

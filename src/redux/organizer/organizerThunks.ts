import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Organizer } from "./types";

const API_URL = import.meta.env.VITE_API_URL;

export const fetchOrganizers = createAsyncThunk<Organizer[]>(
  "organizer/fetchAll",
  async () => {
    try {
      const res = await axios.get<Organizer[]>(`${API_URL}/organizers`);
      return res.data;
    } catch (error) {
      console.error("Fetch organizers failed:", error);
      throw new Error("Failed to fetch organizers");
    }
  }
);

export const createOrganizer = createAsyncThunk<Organizer, Partial<Organizer>>(
  "organizer/create",
  async (data) => {
    try {
      const res = await axios.post<Organizer>(`${API_URL}/organizers`, data, {
        headers: { "Content-Type": "application/json" },
      });
      return res.data;
    } catch (error) {
      console.error("Create organizer failed:", error);
      throw new Error("Failed to create organizer");
    }
  }
);

export const updateOrganizer = createAsyncThunk<
  Organizer,
  { id: number; data: Partial<Organizer> }
>("organizer/update", async ({ id, data }) => {
  try {
    const res = await axios.patch<Organizer>(
      `${API_URL}/organizers/${id}`,
      data,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return res.data;
  } catch (error) {
    console.error("Update organizer failed:", error);
    throw new Error("Failed to update organizer");
  }
});

export const deleteOrganizer = createAsyncThunk<number, number>(
  "organizer/delete",
  async (id) => {
    try {
      await axios.delete(`${API_URL}/organizers/${id}`);
      return id;
    } catch (error) {
      console.error("Delete organizer failed:", error);
      throw new Error("Failed to delete organizer");
    }
  }
);

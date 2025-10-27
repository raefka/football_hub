import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import axios from "axios";
import { redirect } from "@tanstack/react-router";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



export const isAuthenticated = async () => {
  try {
    const response = await axios.post(
      "http://localhost:4000/api/refresh",
      {},
      { withCredentials: true }
    );

    if (response.status === 200) {
      return true;
    }
  } catch (err) {
    throw redirect({ to: "/login" });
  }
};


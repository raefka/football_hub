import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import axios from "axios";
import { redirect } from "@tanstack/react-router";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string) {
  const date = new Date(dateString);

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month}/${year} ${hours}:${minutes}`;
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


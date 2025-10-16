import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import axios from "axios";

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
    return response.status === 200;
  } catch (err) {
    console.warn("Auth check failed:", err);
    return false;
  }
};

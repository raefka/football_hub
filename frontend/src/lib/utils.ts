import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getAuthToken(): string | null {
  const match = document.cookie.match(/(?:^|;\s*)authToken=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

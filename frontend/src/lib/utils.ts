import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const isAuthenticated = () =>{
  const user = localStorage.getItem('current-user-store');

  return  user ? true : false;
}

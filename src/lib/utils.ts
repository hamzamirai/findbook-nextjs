import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const APP_STORE_URL = "https://apps.apple.com/us/app/id6747615982";
export const SUPPORT_EMAIL = "hamzachaouki23@gmail.com";

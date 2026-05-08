import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const APP_STORE_URL = "https://apps.apple.com/app/findmybook";
export const SUPPORT_EMAIL = "support@findmybook.app";

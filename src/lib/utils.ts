import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = "https://findbook.app";
export const APP_NAME = "Find Book";
export const APP_STORE_ID = "6747615982";
// No storefront segment, so the App Store opens in the visitor's own country.
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const SUPPORT_EMAIL = "hamzachaouki23@gmail.com";

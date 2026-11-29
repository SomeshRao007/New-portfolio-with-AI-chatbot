
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Storage throws when the browser blocks it (strict privacy settings); the choice then lasts for this page only.
export function persist(area: 'localStorage' | 'sessionStorage', key: string, value: string) {
  try {
    window[area].setItem(key, value);
  } catch {}
}

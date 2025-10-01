import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function ensure(value: string | undefined) {
  if (!value) {
    throw new Error('Environment variable is not set');
  }
  return value as string;
}
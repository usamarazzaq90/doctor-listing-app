import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format date for display
export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Format time for display
export function formatTime(timeSlot: string): string {
  return timeSlot;
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

// Check if a date is in the future
export function isFutureDate(date: string): boolean {
  return new Date(date) > new Date();
}

// Generate time slots for a day
export function generateTimeSlots(): string[] {
  const slots = [];
  for (let hour = 9; hour <= 17; hour++) {
    const time = `${hour.toString().padStart(2, '0')}:00`;
    slots.push(`${time} - ${(hour + 1).toString().padStart(2, '0')}:00`);
  }
  return slots;
} 
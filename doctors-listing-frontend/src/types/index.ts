// User/Patient types
export interface User {
  id: number;
  name: string;
  email: string;
}

// Doctor types
export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  email: string;
}

// Availability types
export interface DoctorAvailability {
  id: number;
  doctorId: number;
  date: string;
  timeSlot: string;
}

// Appointment types
export interface Appointment {
  id: number;
  userId: number;
  doctorId: number;
  date: string;
  timeSlot: string;
  doctor: Doctor;
  user: User;
}

// Auth types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// API Response types
export interface ApiResponse<T> {
  data?: T;
  message?: string;
  error?: string;
}

// Form types
export interface AppointmentFormData {
  doctorId: number;
  date: string;
  timeSlot: string;
} 
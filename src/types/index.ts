export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;}

export interface Space {
  id: number;
  title: string;
  author: string;
  category: number;
  availableCopies: number;
  description:string;
}

export interface Slot {
  id: number;
  startsAt: string;
  available: boolean;
}

export interface SpaceDetail extends Space {
  slots: Slot[];
}

export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;

  totalItems: number;
  totalPages: number;
}

export interface ReservationRequest {
  slotId: number;
  attendees: number;
}

export interface ApiError {
  code: string;
  message: string;
}

export interface MyRecord{
    
}
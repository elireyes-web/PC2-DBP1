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
  name: string;
  campus: string;
  capacity: number;
  availableSlots: number;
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

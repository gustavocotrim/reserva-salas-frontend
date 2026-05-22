export type User = {
  id: number;
  email: string;
};

export type LoginResponse = {
  token: string;
  user: User;
};

export type Location = {
  id: number;
  name: string;
};

export type Room = {
  id: number;
  name: string;
  location_id: number;
};

export type Reservation = {
  id: number;
  location_id: number;
  room_id: number;
  start_at: string;
  end_at: string;
  responsible: string;
  coffee: boolean;
  people_count?: number | null;
  description?: string | null;
};

export type ReservationPayload = Omit<Reservation, 'id'>;

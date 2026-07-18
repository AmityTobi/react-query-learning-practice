export interface Event {
  id: string;
  image: string;
  title: string;
  location: string;
  date: string;
  time?: string;
  description?: string;
}

export interface EventFormData {
  title: string;
  image: string;
  location: string;
  date: string;
  time?: string;
  description?: string;
}

export interface CreateEventRequest {
  event: EventFormData;
}

export interface UpdateEventRequest {
  id: string;
  event: EventFormData;
}

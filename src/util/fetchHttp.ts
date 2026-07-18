import { Event, CreateEventRequest, UpdateEventRequest } from "../types/events";
import { ImageData } from "../components/ImagePicker";
import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient();

interface ErrorInfo {
  message: string;
}
export interface HttpError extends Error {
  code: number;
  info: ErrorInfo;
}

interface EventsResponse {
  events: Event[];
}

interface FetchEventsProps {
  id?: string;
  max?: number;
  signal?: AbortSignal;
  searchTerm?: string;
}

interface EventResponse {
  event: Event;
}

interface FetchImageResponse {
  images: ImageData[];
}
export async function fetchEvents({
  signal,
  searchTerm,
  max,
}: FetchEventsProps) {
  let url = "http://localhost:3000/events";

  if (searchTerm && max) {
    url += "?search=" + searchTerm + "&max=" + max;
  } else if (searchTerm) {
    url += "?search=" + searchTerm;
  } else if (max) {
    url += "?max=" + max;
  }

  const response = await fetch(url, { signal });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while fetching the events",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { events }: EventsResponse = await response.json();

  return events;
}

export async function createNewEvents(eventData: CreateEventRequest) {
  const response = await fetch("http://localhost:3000/events", {
    method: "POST",
    body: JSON.stringify(eventData),
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while creating the events",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { event }: EventResponse = await response.json();

  return event;
}

export async function fetchSelectableImages({ signal }: FetchEventsProps) {
  const response = await fetch(`http://localhost:3000/events/images`, {
    signal,
  });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while fetching the images",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { images }: FetchImageResponse = await response.json();

  return images;
}

export async function fetchEvent({ id, signal }: FetchEventsProps) {
  const response = await fetch(`http://localhost:3000/events/${id}`, {
    signal,
  });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while fetching the event",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { event }: EventResponse = await response.json();

  return event;
}

export async function deleteEvent({
  id,
}: FetchEventsProps): Promise<{ message: string }> {
  const response = await fetch(`http://localhost:3000/events/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while deleting the event",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  return response.json();
}

export async function updateEvent({
  id,
  event,
}: UpdateEventRequest): Promise<Event> {
  const response = await fetch(`http://localhost:3000/events/${id}`, {
    method: "PUT",
    body: JSON.stringify({ event }),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = new Error(
      "An error occurred while updating the event",
    ) as HttpError;
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { event: updatedEvent }: EventResponse = await response.json();

  return updatedEvent;
}

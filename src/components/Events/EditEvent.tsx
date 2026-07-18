import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";

import Modal from "../UI/Modal";
import EventForm from "./EventForm";
import { type EventFormData } from "../../types/events";
import { Event } from "../../types/events";
import {
  fetchEvent,
  HttpError,
  updateEvent,
  queryClient,
} from "../../util/fetchHttp";
import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";

export default function EditEvent() {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  const { data, isPending, isError, error } = useQuery<Event, HttpError>({
    queryKey: ["events", id],
    queryFn: ({ signal }) => fetchEvent({ id, signal }),
  });

  const { mutate } = useMutation({
    mutationFn: updateEvent,
    onMutate: async (data) => {
      const newData = data.event;

      await queryClient.cancelQueries({ queryKey: ["events", id] });

      const previousEvent = queryClient.getQueryData(["events", id]);

      queryClient.setQueryData(["events", id], newData);

      return { previousEvent };
    },

    onError: (error, data, context) => {
      queryClient.setQueryData(["events", id], context?.previousEvent);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["events", id] });
    },
  });

  function handleSubmit(formData: EventFormData) {
    if (!id) return;

    mutate({ id, event: formData });
    navigate("../");
  }

  function handleClose() {
    navigate("../");
  }

  let content;

  if (isPending) {
    content = (
      <div className="center">
        <LoadingIndicator />
      </div>
    );
  }

  if (isError) {
    content = (
      <>
        <ErrorBlock
          title="Failed to load event"
          message={
            error.info.message ||
            "Failed to load event. Please check your inputs and try again later"
          }
        />
        <div className="form--actions">
          <Link to="../" className="button">
            Okay
          </Link>
        </div>
      </>
    );
  }

  if (data) {
    content = (
      <EventForm inputData={data} onSubmit={handleSubmit}>
        <Link to="../" className="button-text">
          Cancel
        </Link>
        <button type="submit" className="button">
          Update
        </button>
      </EventForm>
    );
  }

  return <Modal onClose={handleClose}>{content}</Modal>;
}

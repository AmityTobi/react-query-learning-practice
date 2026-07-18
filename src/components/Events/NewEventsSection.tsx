import { useQuery } from "@tanstack/react-query";

import LoadingIndicator from "../UI/LoadingIndicator";
import ErrorBlock from "../UI/ErrorBlock";
import EventItem from "./EventItem";
import { fetchEvents, HttpError } from "../../util/fetchHttp";
import { Event } from "../../types/events";

type QueryKeyData = {
  max: number;
};

export default function NewEventsSection() {
  const { data, isPending, isError, error } = useQuery<Event[], HttpError>({
    queryKey: ["events", { max: 3 }],
    queryFn: ({ signal, queryKey }) => {
      const [, queryData] = queryKey as [string, QueryKeyData];
      return fetchEvents({ signal, max: queryData.max });
    },
    staleTime: 5000,
  });

  let content;

  if (isPending) {
    content = <LoadingIndicator />;
  }

  if (isError) {
    content = (
      <ErrorBlock
        title="An error occurred"
        message={error.info?.message || "Failed to fetch events"}
      />
    );
  }

  if (data) {
    content = (
      <ul className="events-list">
        {data.map((event) => (
          <li key={event.id}>
            <EventItem event={event} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section className="content-section" id="new-events-section">
      <header>
        <h2>Recently added events</h2>
      </header>
      {content}
    </section>
  );
}

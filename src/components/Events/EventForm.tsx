import { useState, type FormEvent } from "react";
import { useQuery } from "@tanstack/react-query";

import ImagePicker from "../ImagePicker";
import { type EventFormData } from "../../types/events";
import { fetchSelectableImages } from "../../util/fetchHttp";
import ErrorBlock from "../UI/ErrorBlock";

interface EventFormProps {
  inputData?: EventFormData ;
  children: React.ReactNode;
  onSubmit: (data: EventFormData) => void;
}

export default function EventForm({
  inputData,
  onSubmit,
  children,
}: EventFormProps) {
  const [selectedImage, setSelectedImage] = useState(inputData?.image ?? "");

  const { data, isPending, isError } = useQuery({
    queryKey: ["event-image"],
    queryFn: fetchSelectableImages,
  });

  function handleSelectImage(image: string) {
    setSelectedImage(image);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const data: EventFormData = {
      title: formData.get("title") as string,
      image: selectedImage,
      location: formData.get("location") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      description: formData.get("description") as string,
    };

    onSubmit(data);
  }

  return (
    <form id="event-form" onSubmit={handleSubmit}>
      <p className="control">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={inputData?.title ?? ""}
        />
      </p>
      {isPending && <p>Loading selectable images</p>}
      {isError && (
        <ErrorBlock
          title="Failed to load selectable images"
          message="Please try again later"
        />
      )}
      {data && (
        <div className="control">
          <ImagePicker
            images={data}
            onSelect={handleSelectImage}
            selectedImage={selectedImage}
          />
        </div>
      )}

      <p className="control">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          defaultValue={inputData?.description ?? ""}
        />
      </p>

      <div className="controls-row">
        <p className="control">
          <label htmlFor="date">Date</label>
          <input
            type="date"
            id="date"
            name="date"
            defaultValue={inputData?.date ?? ""}
          />
        </p>

        <p className="control">
          <label htmlFor="time">Time</label>
          <input
            type="time"
            id="time"
            name="time"
            defaultValue={inputData?.time ?? ""}
          />
        </p>
      </div>

      <p className="control">
        <label htmlFor="location">Location</label>
        <input
          type="text"
          id="location"
          name="location"
          defaultValue={inputData?.location ?? ""}
        />
      </p>

      <p className="form-actions">{children}</p>
    </form>
  );
}

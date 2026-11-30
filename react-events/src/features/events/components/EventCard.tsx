import React from "react";
import type { TMEvent } from "../types";
import { Link, useNavigate } from "react-router";
import { useFavorites } from "../hooks/useFavorites";

interface EventCardProps {
  event: TMEvent;
}

const EventCard = ({ event }: EventCardProps) => {
  const firstImage = event.images[0];

  const { toggleFavorite } = useFavorites();
  const navigate = useNavigate();

  return (
    // <Link to={`/events/${event.id}`}>
    <div
      onClick={() => {
        navigate(`/events/${event.id}`);
      }}>
      <img src={firstImage.url} alt="" />
      <h1>{event.name}</h1>
      <p>{event.description}</p>
      <button
        onClick={(evt) => {
          toggleFavorite(event);
          evt.stopPropagation();
        }}>
        Voeg toe aan favorieten
      </button>
    </div>
    // </Link>
  );
};

export default EventCard;

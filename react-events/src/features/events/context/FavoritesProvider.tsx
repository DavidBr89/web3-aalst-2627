import React, { useState, type PropsWithChildren } from "react";
import { FavoritesContext } from "./FavoritesContext";
import type { TMEvent } from "../types";

const FavoritesProvider = (props: PropsWithChildren) => {
  const [favorites, setFavorites] = useState<TMEvent[]>([]);

  const toggleFavorite = (event: TMEvent) => {
    setFavorites([...favorites, event]);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
      {props.children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;

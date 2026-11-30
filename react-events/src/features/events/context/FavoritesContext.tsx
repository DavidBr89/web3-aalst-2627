// Stap 1: Aanmaken van onze context

import { createContext } from "react";
import type { TMEvent } from "../types";

interface FavoritesContextType {
  favorites: TMEvent[];
  toggleFavorite: (event: TMEvent) => void;
}

export const FavoritesContext = createContext<FavoritesContextType | null>(
  null,
);

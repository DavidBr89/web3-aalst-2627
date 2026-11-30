import { useFavorites } from "../../events/hooks/useFavorites";

const FavoritesPage = () => {
  const { favorites } = useFavorites();

  return (
    <div>
      {favorites.length === 0 && <p>Geen favorieten</p>}
      {favorites.map((f) => (
        <p key={f.id}>{f.name}</p>
      ))}
    </div>
  );
};

export default FavoritesPage;

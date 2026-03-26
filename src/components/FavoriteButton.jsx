import { useFavoritesContext } from "../context/FavoritesContext";
import "./FavoriteButton.css";

function FavoriteButton({ movie, size = "md" }) {
  const { isFavorite, toggleFavorite } = useFavoritesContext();
  const active = isFavorite(movie.id);

  return (
    <button
      className={`fav-btn fav-${size} ${active ? "fav-active" : ""}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(movie);
      }}
      title={active ? "Remove from favorites" : "Add to favorites"}
    >
      {active ? "❤️" : "🤍"}
    </button>
  );
}

export default FavoriteButton;

import { useFavoritesContext } from "../context/FavoritesContext";
import MovieCard from "../components/MovieCard";
import "./Favorites.css";

function Favorites() {
  const { favorites } = useFavoritesContext();

  return (
    <div className="favorites-page">
      <h1>❤️ My Favorites</h1>
      <p className="fav-subtitle">
        {favorites.length === 0
          ? "You haven't saved any movies yet. Browse movies and click the heart to save them!"
          : `${favorites.length} movie${favorites.length > 1 ? "s" : ""} saved`}
      </p>

      {favorites.length > 0 && (
        <div className="movie-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      {favorites.length === 0 && (
        <div className="empty-state">
          <span>🎬</span>
          <p>Start exploring and save your favorite movies!</p>
        </div>
      )}
    </div>
  );
}

export default Favorites;

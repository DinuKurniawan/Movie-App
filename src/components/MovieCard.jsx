import { Link } from "react-router-dom";
import { getImageUrl } from "../services/api";
import FavoriteButton from "./FavoriteButton";
import "./MovieCard.css";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-poster">
        {movie.poster_path ? (
          <img src={getImageUrl(movie.poster_path, "w342")} alt={movie.title} loading="lazy" />
        ) : (
          <div className="no-poster">🎬</div>
        )}
        <div className="play-overlay">
          <div className="play-btn">▶</div>
        </div>
        <div className="movie-rating">⭐ {movie.vote_average?.toFixed(1)}</div>
        <div className="movie-fav">
          <FavoriteButton movie={movie} size="sm" />
        </div>
      </div>
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <p>{movie.release_date?.split("-")[0]}</p>
      </div>
    </Link>
  );
}

export default MovieCard;

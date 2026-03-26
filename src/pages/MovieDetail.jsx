import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMovieDetails, getImageUrl } from "../services/api";
import CastCard from "../components/CastCard";
import MovieCard from "../components/MovieCard";
import TrailerModal from "../components/TrailerModal";
import FavoriteButton from "../components/FavoriteButton";
import "./MovieDetail.css";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    setLoading(true);
    window.scrollTo(0, 0);
    getMovieDetails(id)
      .then(setMovie)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading"><div className="spinner" /><p>Loading...</p></div>;
  if (!movie) return <div className="loading"><p>Movie not found.</p></div>;

  const trailer = movie.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube"
  );
  const cast = movie.credits?.cast?.slice(0, 12) || [];
  const director = movie.credits?.crew?.find((c) => c.job === "Director");
  const similar = movie.similar?.results?.slice(0, 6) || [];

  return (
    <div className="movie-detail">
      <div
        className="detail-backdrop"
        style={{ backgroundImage: `url(${getImageUrl(movie.backdrop_path, "w1280")})` }}
      >
        <div className="backdrop-gradient" />
      </div>

      <div className="detail-content">
        <div className="detail-top">
          <div className="poster-wrapper">
            <img className="detail-poster" src={getImageUrl(movie.poster_path)} alt={movie.title} />
            {trailer && (
              <button className="poster-play" onClick={() => setShowTrailer(true)}>
                <span className="poster-play-icon">▶</span>
              </button>
            )}
          </div>

          <div className="detail-info">
            <h1>{movie.title} <span className="year">({movie.release_date?.split("-")[0]})</span></h1>

            <div className="detail-meta">
              <span className="rating-badge">⭐ {movie.vote_average?.toFixed(1)}/10</span>
              <span>{movie.runtime} min</span>
              <span>{movie.release_date}</span>
              {director && <span>🎬 {director.name}</span>}
            </div>

            <div className="detail-genres">
              {movie.genres?.map((g) => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>

            <p className="detail-overview">{movie.overview}</p>

            <div className="detail-actions">
              {trailer && (
                <button className="btn btn-primary btn-play" onClick={() => setShowTrailer(true)}>
                  ▶ Watch Trailer
                </button>
              )}
              <FavoriteButton movie={movie} size="lg" />
            </div>
          </div>
        </div>

        {cast.length > 0 && (
          <section className="detail-section">
            <h2>🎭 Cast</h2>
            <div className="cast-scroll">
              {cast.map((person) => (
                <CastCard key={person.credit_id} person={person} />
              ))}
            </div>
          </section>
        )}

        {similar.length > 0 && (
          <section className="detail-section">
            <h2>🎥 Similar Movies</h2>
            <div className="similar-grid">
              {similar.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </section>
        )}
      </div>

      {showTrailer && trailer && (
        <TrailerModal videoKey={trailer.key} onClose={() => setShowTrailer(false)} />
      )}
    </div>
  );
}

export default MovieDetail;

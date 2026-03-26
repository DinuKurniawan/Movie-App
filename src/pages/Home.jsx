import { useEffect, useState } from "react";
import { getNowPlaying, getPopularMovies, getTopRated, getUpcoming, getTrendingMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./Home.css";

const CATEGORIES = [
  { key: "trending", label: "🔥 Trending" },
  { key: "now_playing", label: "🎬 Now Playing" },
  { key: "popular", label: "⭐ Popular" },
  { key: "top_rated", label: "🏆 Top Rated" },
  { key: "upcoming", label: "📅 Upcoming" },
];

const fetchers = {
  trending: () => getTrendingMovies(),
  now_playing: (p) => getNowPlaying(p),
  popular: (p) => getPopularMovies(p),
  top_rated: (p) => getTopRated(p),
  upcoming: (p) => getUpcoming(p),
};

function Home() {
  const [category, setCategory] = useState("trending");
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchers[category](page)
      .then((data) => {
        setMovies(data.results);
        setTotalPages(data.total_pages || 1);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [category, page]);

  const handleCategory = (key) => {
    setCategory(key);
    setPage(1);
  };

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Discover Movies</h1>
        <p>Explore trending, popular, and upcoming films</p>
      </div>

      <div className="category-tabs">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            className={`tab ${category === c.key ? "active" : ""}`}
            onClick={() => handleCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner" />
          <p>Loading movies...</p>
        </div>
      ) : (
        <>
          <div className="movie-grid">
            {movies.map((movie, i) => (
              <div key={movie.id} style={{ animationDelay: `${i * 0.05}s` }}>
                <MovieCard movie={movie} />
              </div>
            ))}
          </div>
          {category !== "trending" && (
            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
          )}
        </>
      )}
    </div>
  );
}

export default Home;

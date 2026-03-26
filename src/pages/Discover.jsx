import { useEffect, useState } from "react";
import { getGenres, discoverMovies } from "../services/api";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./Discover.css";

const YEAR_OPTIONS = ["", "2026", "2025", "2024", "2023", "2022", "2021", "2020", "2010", "2000", "1990"];
const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "release_date.desc", label: "Newest" },
  { value: "release_date.asc", label: "Oldest" },
];

function Discover() {
  const [genres, setGenres] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [year, setYear] = useState("");

  useEffect(() => {
    getGenres().then(setGenres).catch(console.error);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = { sort_by: sortBy, page, "vote_count.gte": 50 };
    if (selectedGenre) params.with_genres = selectedGenre;
    if (year) params.primary_release_year = year;

    discoverMovies(params)
      .then((data) => { setMovies(data.results); setTotalPages(data.total_pages); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedGenre, sortBy, year, page]);

  const reset = (setter, value) => { setter(value); setPage(1); };

  return (
    <div className="discover-page">
      <h1>Discover Movies</h1>
      <p className="discover-subtitle">Browse and filter movies by genre, year, and more</p>

      <div className="discover-filters">
        <div className="genre-pills">
          <button className={`pill ${!selectedGenre ? "active" : ""}`} onClick={() => reset(setSelectedGenre, "")}>
            All
          </button>
          {genres.map((g) => (
            <button
              key={g.id}
              className={`pill ${selectedGenre === String(g.id) ? "active" : ""}`}
              onClick={() => reset(setSelectedGenre, String(g.id))}
            >
              {g.name}
            </button>
          ))}
        </div>

        <div className="filter-selects">
          <select value={year} onChange={(e) => reset(setYear, e.target.value)}>
            <option value="">All Years</option>
            {YEAR_OPTIONS.filter(Boolean).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>

          <select value={sortBy} onChange={(e) => reset(setSortBy, e.target.value)}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading"><div className="spinner" /><p>Loading...</p></div>
      ) : movies.length === 0 ? (
        <div className="no-results"><span>🎬</span><p>No movies found. Try a different filter!</p></div>
      ) : (
        <>
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}

export default Discover;

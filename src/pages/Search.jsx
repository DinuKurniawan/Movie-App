import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMovies, getImageUrl } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";
import MovieCard from "../components/MovieCard";
import Pagination from "../components/Pagination";
import "./Search.css";

function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";
  const [input, setInput] = useState(urlQuery);
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const debouncedInput = useDebounce(input, 400);

  useEffect(() => {
    if (debouncedInput.length < 2) { setSuggestions([]); return; }
    if (debouncedInput === urlQuery) return;
    searchMovies(debouncedInput, 1)
      .then((data) => setSuggestions(data.results.slice(0, 5)))
      .catch(() => {});
  }, [debouncedInput]);

  useEffect(() => {
    if (!urlQuery) return;
    setLoading(true);
    searchMovies(urlQuery, page)
      .then((data) => {
        setResults(data.results);
        setTotalPages(data.total_pages);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [urlQuery, page]);

  const doSearch = (query) => {
    if (!query.trim()) return;
    setSearchParams({ q: query.trim() });
    setPage(1);
    setShowSuggestions(false);
    setInput(query.trim());
  };

  return (
    <div className="search-page">
      <div className="search-hero">
        <h1>Search Movies</h1>
        <div className="search-box">
          <input
            type="text"
            value={input}
            onChange={(e) => { setInput(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            onKeyDown={(e) => e.key === "Enter" && doSearch(input)}
            placeholder="Type a movie name..."
          />
          <button onClick={() => doSearch(input)}>Search</button>

          {showSuggestions && suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((s) => (
                <li key={s.id} onMouseDown={() => doSearch(s.title)}>
                  {s.poster_path && <img src={getImageUrl(s.poster_path, "w92")} alt="" />}
                  <div>
                    <span className="sug-title">{s.title}</span>
                    <span className="sug-year">{s.release_date?.split("-")[0]}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {urlQuery && (
        <p className="result-count">
          {loading ? "Searching..." : `Results for "${urlQuery}"`}
        </p>
      )}

      {!loading && results.length === 0 && urlQuery && (
        <div className="no-results">
          <span>😔</span>
          <p>No movies found for "{urlQuery}"</p>
        </div>
      )}

      <div className="movie-grid">
        {results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {results.length > 0 && (
        <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}

export default Search;

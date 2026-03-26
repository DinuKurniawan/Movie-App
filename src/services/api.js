import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY },
});

// Images
export const getImageUrl = (path, size = "w500") =>
  path ? `${IMAGE_BASE}/${size}${path}` : null;

// Movies by category
export const getNowPlaying = (page = 1) =>
  api.get("/movie/now_playing", { params: { page } }).then((r) => r.data);

export const getPopularMovies = (page = 1) =>
  api.get("/movie/popular", { params: { page } }).then((r) => r.data);

export const getTopRated = (page = 1) =>
  api.get("/movie/top_rated", { params: { page } }).then((r) => r.data);

export const getUpcoming = (page = 1) =>
  api.get("/movie/upcoming", { params: { page } }).then((r) => r.data);

export const getTrendingMovies = () =>
  api.get("/trending/movie/week").then((r) => r.data);

// Movie details with credits, videos, similar
export const getMovieDetails = (id) =>
  api
    .get(`/movie/${id}`, {
      params: { append_to_response: "credits,videos,similar,recommendations" },
    })
    .then((r) => r.data);

// Search
export const searchMovies = (query, page = 1) =>
  api.get("/search/movie", { params: { query, page } }).then((r) => r.data);

// Genres
export const getGenres = () =>
  api.get("/genre/movie/list").then((r) => r.data.genres);

// Discover with filters
export const discoverMovies = (params = {}) =>
  api.get("/discover/movie", { params }).then((r) => r.data);

export default api;

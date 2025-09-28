import axios from "axios";

// Helper function to format movie data
const formatMovieData = (movie) => ({
  id: movie.id,
  original_title: movie.original_title,
  original_language: movie.original_language,
  vote_average: movie.vote_average,
  overview: movie.overview,
  release_date: movie.release_date,
  poster_path: movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null,
  backdrop_path: movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null,
});

export const getMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", page } }
    );

    const movies = response.data.results.map(formatMovieData);

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
};

export const searchMovies = async (req, res) => {

  try {
    const query = req.query.query; // ?query=batman
    const page = Number(req.query.page) || 1;

    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const response = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", query, page } }
    );

    const movies = response.data.results.map((movie) => ({
      id: movie.id,
      original_title: movie.original_title,
      original_language: movie.original_language,
      vote_average:movie.vote_average,
      overview: movie.overview,
      poster_path: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : null,
    }));

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to search movies" });
  }
};

// Get upcoming movies
export const getUpcomingMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/upcoming",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", page } }
    );

    const movies = response.data.results.map(formatMovieData);

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch upcoming movies" });
  }
};

// Get now playing movies
export const getNowPlayingMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/now_playing",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", page } }
    );

    const movies = response.data.results.map(formatMovieData);

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch now playing movies" });
  }
};

// Get popular movies (updated existing function)
export const getPopularMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/popular",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", page } }
    );

    const movies = response.data.results.map(formatMovieData);

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch popular movies" });
  }
};

// Get top rated movies
export const getTopRatedMovies = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const response = await axios.get(
      "https://api.themoviedb.org/3/movie/top_rated",
      { params: { api_key: '906a29f48a562561be80987214d1ed77', language: "en-US", page } }
    );

    const movies = response.data.results.map(formatMovieData);

    res.json({
      page: response.data.page,
      total_pages: response.data.total_pages,
      movies,
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch top rated movies" });
  }
};
import express from "express";
import { 
  getMovies, 
  searchMovies, 
  getUpcomingMovies, 
  getNowPlayingMovies, 
  getPopularMovies, 
  getTopRatedMovies 
} from "../controllers/movieController.js";

const router = express.Router();

// Movie category endpoints
router.get("/upcoming", getUpcomingMovies);
router.get("/now-playing", getNowPlayingMovies);
router.get("/popular", getPopularMovies);
router.get("/top-rated", getTopRatedMovies);

// Legacy endpoints (keeping for backward compatibility)
router.get("/get-movie", getMovies);
router.get("/search-movie", searchMovies);

export default router;

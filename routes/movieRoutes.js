import express from "express";
import { 
  getMovies, 
  searchMovies, 
  getSeries,
  getEpisodes,
  getMovieById
} from "../controllers/movieController.js";

const router = express.Router();

router.get("/movies", getMovies);          
router.get("/series", getSeries);           
router.get("/episodes", getEpisodes);       
router.get("/search", searchMovies);        
router.get("/:id", getMovieById);      

export default router;

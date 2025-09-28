import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({
  id: Number,
  original_title: String,
  overview: String,
  poster_path: String,
});

export default mongoose.model("Movie", movieSchema);

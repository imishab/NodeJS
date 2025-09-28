import axios from "axios";

const API_KEY = '289c4ef9';


// Get movie details by IMDb ID
export const getMovieById = async (req, res) => {
  try {
    const { id } = req.params; 

    const response = await axios.get("http://www.omdbapi.com/", {
      params: {
        apikey: API_KEY,
        i: id,   
        plot: "full",
      },
    });

    if (response.data.Response === "False") {
      return res.status(404).json({ error: response.data.Error });
    }

    res.json(response.data);
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch movie details" });
  }
};

export const searchMovies = async (req, res) => {
  try {
    const { query, type, year, limit = 100, detailed = false } = req.query;

    if (!query) {
      return res.status(400).json({ error: "Search query is required" });
    }

    const maxLimit = Math.min(parseInt(limit), 100);
    const pagesNeeded = Math.ceil(maxLimit / 10);
    const allResults = [];

    // Fetch multiple pages to get up to 100 results
    for (let page = 1; page <= pagesNeeded && allResults.length < maxLimit; page++) {
      const params = {
        apikey: API_KEY,
        s: query,
        page,
      };

      if (type) {
        params.type = type;
      }

      if (year) {
        params.y = year;
      }

      const response = await axios.get("http://www.omdbapi.com/", { params });

      if (response.data.Response === "False") {
        if (page === 1) {
          return res.status(404).json({ error: response.data.Error });
        }
        break;
      }

      const pageResults = response.data.Search.map((item) => ({
        id: item.imdbID,
        title: item.Title,
        imdbRating: item.imdbRating || null,
        imdbID: item.imdbID,
        Released:item.Released,
        Actors:item.Actors,
        Writer:item.Writer,
        Director:item.Director,
        year: item.Year,
        type: item.Type,
        poster: item.Poster !== "N/A" ? item.Poster : null,
      }));

      allResults.push(...pageResults);

      if (pageResults.length < 10) {
        break;
      }
    }

    // If detailed is requested, fetch full details for each item
    if (detailed === 'true') {
      const detailedResults = [];
      for (const item of allResults.slice(0, maxLimit)) {
        try {
          const detailResponse = await axios.get("http://www.omdbapi.com/", {
            params: {
              apikey: API_KEY,
              i: item.id,
              plot: "full",
            },
          });

          if (detailResponse.data.Response === "True") {
            detailedResults.push(detailResponse.data);
          }
        } catch (error) {
          console.error(`Failed to fetch details for ${item.id}:`, error.message);
        }
      }

      return res.json({
        totalResults: detailedResults.length,
        results: detailedResults,
      });
    }

    res.json({
      totalResults: allResults.length,
      results: allResults.slice(0, maxLimit),
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to search content" });
  }
};

export const getMovies = async (req, res) => {
  try {
    const { year, limit = 100, detailed = false } = req.query;

    const maxLimit = Math.min(parseInt(limit), 100);
    const pagesNeeded = Math.ceil(maxLimit / 10);
    const allResults = [];

    for (let page = 1; page <= pagesNeeded && allResults.length < maxLimit; page++) {
      const params = {
        apikey: API_KEY,
        s: "movie",
        type: "movie",
        page,
      };

      if (year) {
        params.y = year;
      }

      const response = await axios.get("http://www.omdbapi.com/", { params });

      if (response.data.Response === "False") {
        if (page === 1) {
          return res.status(404).json({ error: response.data.Error });
        }
        break;
      }

      const pageResults = response.data.Search.map((item) => ({
        id: item.imdbID,
        title: item.Title,
        year: item.Year,
        type: item.Type,
        poster: item.Poster !== "N/A" ? item.Poster : null,
      }));

      allResults.push(...pageResults);

      if (pageResults.length < 10) {
        break;
      }
    }

    // If detailed is requested, fetch full details for each item
    if (detailed === 'true') {
      const detailedResults = [];
      for (const item of allResults.slice(0, maxLimit)) {
        try {
          const detailResponse = await axios.get("http://www.omdbapi.com/", {
            params: {
              apikey: API_KEY,
              i: item.id,
              plot: "full",
            },
          });

          if (detailResponse.data.Response === "True") {
            detailedResults.push(detailResponse.data);
          }
        } catch (error) {
          console.error(`Failed to fetch details for ${item.id}:`, error.message);
        }
      }

      return res.json({
        totalResults: detailedResults.length,
        results: detailedResults,
      });
    }

    res.json({
      totalResults: allResults.length,
      results: allResults.slice(0, maxLimit),
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch movies" });
  }
};

// Get all series
export const getSeries = async (req, res) => {
  try {
    const { year, limit = 100, detailed = false } = req.query;

    const maxLimit = Math.min(parseInt(limit), 100);
    const pagesNeeded = Math.ceil(maxLimit / 10);
    const allResults = [];

    for (let page = 1; page <= pagesNeeded && allResults.length < maxLimit; page++) {
      const params = {
        apikey: API_KEY,
        s: "series",
        type: "series",
        page,
      };

      if (year) {
        params.y = year;
      }

      const response = await axios.get("http://www.omdbapi.com/", { params });

      if (response.data.Response === "False") {
        if (page === 1) {
          return res.status(404).json({ error: response.data.Error });
        }
        break;
      }

      const pageResults = response.data.Search.map((item) => ({
        id: item.imdbID,
        title: item.Title,
        year: item.Year,
        type: item.Type,
        poster: item.Poster !== "N/A" ? item.Poster : null,
      }));

      allResults.push(...pageResults);

      if (pageResults.length < 10) {
        break;
      }
    }

    // If detailed is requested, fetch full details for each item
    if (detailed === 'true') {
      const detailedResults = [];
      for (const item of allResults.slice(0, maxLimit)) {
        try {
          const detailResponse = await axios.get("http://www.omdbapi.com/", {
            params: {
              apikey: API_KEY,
              i: item.id,
              plot: "full",
            },
          });

          if (detailResponse.data.Response === "True") {
            detailedResults.push(detailResponse.data);
          }
        } catch (error) {
          console.error(`Failed to fetch details for ${item.id}:`, error.message);
        }
      }

      return res.json({
        totalResults: detailedResults.length,
        results: detailedResults,
      });
    }

    res.json({
      totalResults: allResults.length,
      results: allResults.slice(0, maxLimit),
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch series" });
  }
};

// Get all episodes
export const getEpisodes = async (req, res) => {
  try {
    const { year, limit = 100, detailed = false } = req.query;

    const maxLimit = Math.min(parseInt(limit), 100);
    const pagesNeeded = Math.ceil(maxLimit / 10);
    const allResults = [];

    for (let page = 1; page <= pagesNeeded && allResults.length < maxLimit; page++) {
      const params = {
        apikey: API_KEY,
        s: "episode",
        type: "episode",
        page,
      };

      if (year) {
        params.y = year;
      }

      const response = await axios.get("http://www.omdbapi.com/", { params });

      if (response.data.Response === "False") {
        if (page === 1) {
          return res.status(404).json({ error: response.data.Error });
        }
        break;
      }

      const pageResults = response.data.Search.map((item) => ({
        id: item.imdbID,
        title: item.Title,
        year: item.Year,
        type: item.Type,
        poster: item.Poster !== "N/A" ? item.Poster : null,
      }));

      allResults.push(...pageResults);

      if (pageResults.length < 10) {
        break;
      }
    }

    // If detailed is requested, fetch full details for each item
    if (detailed === 'true') {
      const detailedResults = [];
      for (const item of allResults.slice(0, maxLimit)) {
        try {
          const detailResponse = await axios.get("http://www.omdbapi.com/", {
            params: {
              apikey: API_KEY,
              i: item.id,
              plot: "full",
            },
          });

          if (detailResponse.data.Response === "True") {
            detailedResults.push(detailResponse.data);
          }
        } catch (error) {
          console.error(`Failed to fetch details for ${item.id}:`, error.message);
        }
      }

      return res.json({
        totalResults: detailedResults.length,
        results: detailedResults,
      });
    }

    res.json({
      totalResults: allResults.length,
      results: allResults.slice(0, maxLimit),
    });
  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch episodes" });
  }
};


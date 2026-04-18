import axios from 'axios';
import { ENV_VARS } from '../config/env.config.js';

/**
 * Fetches data from The Movie Database (TMDB) using the provided URL and API key.
 *
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<Object>} - A promise that resolves to the fetched data.
 *
 * @throws Will throw an error if the request fails or if the response status is not 2xx.
 *
 * @example
 * const movieData = await fetchFromTMDB('https://api.themoviedb.org/3/movie/550');
 * console.log(movieData);
 */
export const fetchFromTMDB = async (url) => {
  // --- MOCK BPYASS FOR DEVELOPMENT ---
  if (!ENV_VARS.TMDB_API_KEY || ENV_VARS.TMDB_API_KEY === 'your_tmdb_v3_api_key_here') {
    console.log("TMDB_API_KEY is missing! Using Mock Data.");
    
    // Create standard mock movies with valid TMDB image paths for testing
    const MOCK_MOVIES = [
      {
        id: 1, title: "Mock Movie 1: The Missing Key", name: "Mock TV 1",
        backdrop_path: "/xJHckVGhE75U9VfX0IARu0TioFw.jpg",
        poster_path: "/xJHckVGhE75U9VfX0IARu0TioFw.jpg",
        overview: "This is mock data because no TMDB API Key was found in the .env file. Please add your key to see real movies!",
        release_date: "2024-01-01", first_air_date: "2024-01-01", adult: false
      },
      {
        id: 2, title: "Mock Movie 2: The Return", name: "Mock TV 2",
        backdrop_path: "/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
        poster_path: "/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
        overview: "This is mock data because no TMDB API Key was found in the .env file. Please add your key to see real movies!",
        release_date: "2024-05-12", first_air_date: "2024-05-12", adult: false
      }
    ];

    // If it's looking for videos/trailers
    if (url.includes('/videos')) {
      return { results: [{ id: "1", key: "dQw4w9WgXcQ", name: "Trailer", site: "YouTube", type: "Trailer" }] };
    }
    
    // If it's looking for movie details specifically
    if (!url.includes('page=') && !url.includes('trending') && url.match(/\/movie\/\d+/)) {
      return MOCK_MOVIES[0];
    }
    
    // Otherwise return a list of results (trending, similar, category)
    return { results: MOCK_MOVIES.concat(MOCK_MOVIES).concat(MOCK_MOVIES) };
  }
  // --- END MOCK BYPASS ---

  // 1. Set the headers for the GET request to TMDB API.
  // Include the required 'Authorization' header with the API key.
  const options = {
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer ' + ENV_VARS.TMDB_API_KEY,
    },
  };

  // 2. Make the GET request to the provided URL with the specified headers
  const response = await axios.get(url, options);

  // 3. Check if there was an error during the request & response status is not 2xx
  if (response.status !== 200) {
    throw new Error('Failed to fetch data from TMDB' + response.statusText);
  }

  // return the fetched data as JSON object
  return response.data;
};

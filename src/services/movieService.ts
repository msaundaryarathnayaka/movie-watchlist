import type { Movie, MovieInput } from '../types/movie';

// Single source of truth for the JSON path.
// BASE_URL makes it work both locally and on GitHub Pages.
const MOVIES_URL = `${import.meta.env.BASE_URL}data/movies.json`;

// Simulated network delay so loading states are visible
const SIMULATED_DELAY_MS = 500;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** READ: load all movies from the JSON file */
export async function fetchMovies(): Promise<Movie[]> {
  let response: Response;

  try {
    response = await fetch(MOVIES_URL);
  } catch {
    throw new Error('Network error: could not reach the server. Check your connection.');
  }

  if (!response.ok) {
    throw new Error(`Could not load movies (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data)) {
    throw new Error('Movie data is in an unexpected format.');
  }

  await delay(SIMULATED_DELAY_MS);
  return data as Movie[];
}

/** CREATE: simulates POST /movies */
export async function createMovie(input: MovieInput): Promise<Movie> {
  await delay(SIMULATED_DELAY_MS);
  return { ...input, id: crypto.randomUUID() };
}

/** UPDATE: simulates PUT /movies/:id */
export async function updateMovie(movie: Movie): Promise<Movie> {
  await delay(SIMULATED_DELAY_MS);
  if (!movie.id) {
    throw new Error('Cannot update a movie without an id.');
  }
  return { ...movie };
}

/** DELETE: simulates DELETE /movies/:id */
export async function deleteMovie(id: string): Promise<string> {
  await delay(SIMULATED_DELAY_MS);
  if (!id) {
    throw new Error('Cannot delete a movie without an id.');
  }
  return id;
}
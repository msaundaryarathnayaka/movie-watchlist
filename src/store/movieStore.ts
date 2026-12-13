import { create } from 'zustand';
import type { Movie, MovieInput } from '../types/movie';
import { createMovie, deleteMovie, fetchMovies, updateMovie } from '../services/movieService';
import { getErrorMessage } from '../utils/getErrorMessage';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'error';

interface MovieState {
  movies: Movie[];
  status: LoadStatus;
  error: string | null;
  loadMovies: (force?: boolean) => Promise<void>;
  addMovie: (input: MovieInput) => Promise<Movie>;
  editMovie: (movie: Movie) => Promise<Movie>;
  removeMovie: (id: string) => Promise<void>;
}

export const useMovieStore = create<MovieState>()((set, get) => ({
  movies: [],
  status: 'idle',
  error: null,

  // Loads the JSON once and caches it. Pass force = true to retry after an error.
  loadMovies: async (force = false) => {
    const { status } = get();
    if (!force && (status === 'loading' || status === 'success')) {
      return;
    }

    set({ status: 'loading', error: null });
    try {
      const movies = await fetchMovies();
      set({ movies, status: 'success' });
    } catch (error) {
      set({ status: 'error', error: getErrorMessage(error) });
    }
  },

  // CRUD actions: call the service first, then update state.
  // Errors are re-thrown so each page can show its own message.
  addMovie: async (input) => {
    const created = await createMovie(input);
    set((state) => ({ movies: [created, ...state.movies] }));
    return created;
  },

  editMovie: async (movie) => {
    const updated = await updateMovie(movie);
    set((state) => ({
      movies: state.movies.map((m) => (m.id === updated.id ? updated : m)),
    }));
    return updated;
  },

  removeMovie: async (id) => {
    await deleteMovie(id);
    set((state) => ({ movies: state.movies.filter((m) => m.id !== id) }));
  },
}));
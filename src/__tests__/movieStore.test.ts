import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createMovie, deleteMovie, fetchMovies } from '../services/movieService';
import { useMovieStore } from '../store/movieStore';
import type { Movie } from '../types/movie';

// Replace the real service with fake functions, so the tests are fast and need no network
vi.mock('../services/movieService', () => ({
  fetchMovies: vi.fn(),
  createMovie: vi.fn(),
  updateMovie: vi.fn(),
  deleteMovie: vi.fn(),
}));

const inception: Movie = {
  id: '1',
  title: 'Inception',
  director: 'Christopher Nolan',
  year: 2010,
  genre: 'Sci-Fi',
  rating: 9,
  status: 'watched',
  synopsis: 'A thief steals secrets through dreams.',
};

const coco: Movie = {
  id: '2',
  title: 'Coco',
  director: 'Lee Unkrich',
  year: 2017,
  genre: 'Animation',
  rating: 8,
  status: 'want-to-watch',
  synopsis: 'A boy journeys into the Land of the Dead.',
};

describe('movieStore', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useMovieStore.setState({ movies: [], status: 'idle', error: null });
  });

  it('loads movies and sets the status to success', async () => {
    vi.mocked(fetchMovies).mockResolvedValue([inception]);

    await useMovieStore.getState().loadMovies();

    const state = useMovieStore.getState();
    expect(state.status).toBe('success');
    expect(state.movies).toEqual([inception]);
  });

  it('stores the error message when loading fails', async () => {
    vi.mocked(fetchMovies).mockRejectedValue(new Error('Network error'));

    await useMovieStore.getState().loadMovies();

    const state = useMovieStore.getState();
    expect(state.status).toBe('error');
    expect(state.error).toBe('Network error');
  });

  it('adds a new movie to the top of the list', async () => {
    useMovieStore.setState({ movies: [inception], status: 'success' });
    vi.mocked(createMovie).mockResolvedValue(coco);

    await useMovieStore.getState().addMovie({
      title: 'Coco',
      director: 'Lee Unkrich',
      year: 2017,
      genre: 'Animation',
      rating: 8,
      status: 'want-to-watch',
      synopsis: 'A boy journeys into the Land of the Dead.',
    });

    expect(useMovieStore.getState().movies.map((m) => m.title)).toEqual(['Coco', 'Inception']);
  });

  it('removes a movie after it is deleted', async () => {
    useMovieStore.setState({ movies: [inception, coco], status: 'success' });
    vi.mocked(deleteMovie).mockResolvedValue('1');

    await useMovieStore.getState().removeMovie('1');

    expect(deleteMovie).toHaveBeenCalledWith('1');
    expect(useMovieStore.getState().movies).toEqual([coco]);
  });
});
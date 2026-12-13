import { useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useMovieStore } from '../store/movieStore';

export function useMovies() {
  const { movies, status, error, loadMovies } = useMovieStore(
    useShallow((state) => ({
      movies: state.movies,
      status: state.status,
      error: state.error,
      loadMovies: state.loadMovies,
    })),
  );

  useEffect(() => {
    void loadMovies();
  }, [loadMovies]);

  return {
    movies,
    error,
    isLoading: status === 'idle' || status === 'loading',
    reload: () => loadMovies(true),
  };
}
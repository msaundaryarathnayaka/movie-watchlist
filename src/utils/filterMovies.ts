import type { Genre, Movie, WatchStatus } from '../types/movie';

export type SortOption = 'title-asc' | 'year-desc' | 'year-asc' | 'rating-desc';

export interface MovieFilters {
  search: string;
  genre: Genre | 'all';
  status: WatchStatus | 'all';
  sortBy: SortOption;
}

export const DEFAULT_FILTERS: MovieFilters = {
  search: '',
  genre: 'all',
  status: 'all',
  sortBy: 'title-asc',
};

export function filterMovies(movies: Movie[], filters: MovieFilters): Movie[] {
  const term = filters.search.trim().toLowerCase();

  const matches = movies.filter((movie) => {
    const matchesSearch =
      term === '' ||
      movie.title.toLowerCase().includes(term) ||
      movie.director.toLowerCase().includes(term);
    const matchesGenre = filters.genre === 'all' || movie.genre === filters.genre;
    const matchesStatus = filters.status === 'all' || movie.status === filters.status;
    return matchesSearch && matchesGenre && matchesStatus;
  });

  return [...matches].sort((a, b) => {
    switch (filters.sortBy) {
      case 'title-asc':
        return a.title.localeCompare(b.title);
      case 'year-desc':
        return b.year - a.year;
      case 'year-asc':
        return a.year - b.year;
      case 'rating-desc':
        return b.rating - a.rating;
    }
  });
}
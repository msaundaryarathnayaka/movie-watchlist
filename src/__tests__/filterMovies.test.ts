import { describe, expect, it } from 'vitest';
import type { Movie } from '../types/movie';
import { DEFAULT_FILTERS, filterMovies } from '../utils/filterMovies';

const movies: Movie[] = [
  { id: '1', title: 'Inception', director: 'Christopher Nolan', year: 2010, genre: 'Sci-Fi', rating: 9, status: 'watched', synopsis: 'Dreams within dreams.' },
  { id: '2', title: 'Coco', director: 'Lee Unkrich', year: 2017, genre: 'Animation', rating: 8, status: 'want-to-watch', synopsis: 'A boy visits the Land of the Dead.' },
  { id: '3', title: 'Interstellar', director: 'Christopher Nolan', year: 2014, genre: 'Sci-Fi', rating: 10, status: 'watching', synopsis: 'Explorers travel through a wormhole.' },
];

describe('filterMovies', () => {
  it('returns all movies sorted by title with the default filters', () => {
    const titles = filterMovies(movies, DEFAULT_FILTERS).map((m) => m.title);
    expect(titles).toEqual(['Coco', 'Inception', 'Interstellar']);
  });

  it('searches title and director without caring about letter case', () => {
    const result = filterMovies(movies, { ...DEFAULT_FILTERS, search: 'NOLAN' });
    expect(result).toHaveLength(2);
  });

  it('combines the genre and status filters', () => {
    const result = filterMovies(movies, { ...DEFAULT_FILTERS, genre: 'Sci-Fi', status: 'watching' });
    expect(result.map((m) => m.title)).toEqual(['Interstellar']);
  });

  it('sorts by highest rating first', () => {
    const result = filterMovies(movies, { ...DEFAULT_FILTERS, sortBy: 'rating-desc' });
    expect(result[0]?.title).toBe('Interstellar');
  });

  it('does not change the original array', () => {
    const before = [...movies];
    filterMovies(movies, { ...DEFAULT_FILTERS, sortBy: 'year-desc' });
    expect(movies).toEqual(before);
  });
});
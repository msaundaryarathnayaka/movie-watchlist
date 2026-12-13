export type WatchStatus = 'want-to-watch' | 'watching' | 'watched';

export type Genre =
  | 'Action'
  | 'Animation'
  | 'Comedy'
  | 'Drama'
  | 'Horror'
  | 'Romance'
  | 'Sci-Fi'
  | 'Thriller';

export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  genre: Genre;
  rating: number; // personal rating from 1 to 10
  status: WatchStatus;
  synopsis: string;
}

// Data needed to create a movie: everything except the id
export type MovieInput = Omit<Movie, 'id'>;

export const GENRES: Genre[] = [
  'Action',
  'Animation',
  'Comedy',
  'Drama',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
];

export const WATCH_STATUSES: { value: WatchStatus; label: string }[] = [
  { value: 'want-to-watch', label: 'Want to watch' },
  { value: 'watching', label: 'Watching' },
  { value: 'watched', label: 'Watched' },
];
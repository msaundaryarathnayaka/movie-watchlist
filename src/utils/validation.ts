import type { Genre, Movie, MovieInput, WatchStatus } from '../types/movie';

export type FormErrors<T> = Partial<Record<keyof T, string>>;

/* ---------- Login ---------- */

export interface LoginValues {
  username: string;
  password: string;
}

export function validateLogin(values: LoginValues): FormErrors<LoginValues> {
  const errors: FormErrors<LoginValues> = {};

  if (!values.username.trim()) {
    errors.username = 'Username is required.';
  } else if (values.username.trim().length < 3) {
    errors.username = 'Username must be at least 3 characters.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

/* ---------- Movie form ---------- */

// Form inputs hold strings, so numbers are stored as text until the form is submitted
export interface MovieFormValues {
  title: string;
  director: string;
  year: string;
  genre: Genre | '';
  rating: string;
  status: WatchStatus;
  synopsis: string;
}

export const FIRST_FILM_YEAR = 1888;
export const MAX_YEAR = new Date().getFullYear() + 1;
export const SYNOPSIS_MIN = 10;
export const SYNOPSIS_MAX = 500;

export const EMPTY_MOVIE_FORM: MovieFormValues = {
  title: '',
  director: '',
  year: '',
  genre: '',
  rating: '',
  status: 'want-to-watch',
  synopsis: '',
};

export function validateMovie(values: MovieFormValues): FormErrors<MovieFormValues> {
  const errors: FormErrors<MovieFormValues> = {};

  // Rule 1: title required, max 100 characters
  const title = values.title.trim();
  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length > 100) {
    errors.title = 'Title must be 100 characters or fewer.';
  }

  // Rule 2: director required, at least 2 characters
  const director = values.director.trim();
  if (!director) {
    errors.director = 'Director is required.';
  } else if (director.length < 2) {
    errors.director = 'Director must be at least 2 characters.';
  }

  // Rule 3: year must be a whole number in a realistic range
  if (!values.year.trim()) {
    errors.year = 'Year is required.';
  } else {
    const year = Number(values.year);
    if (!Number.isInteger(year)) {
      errors.year = 'Year must be a whole number.';
    } else if (year < FIRST_FILM_YEAR || year > MAX_YEAR) {
      errors.year = `Year must be between ${FIRST_FILM_YEAR} and ${MAX_YEAR}.`;
    }
  }

  // Rule 4: genre must be chosen
  if (!values.genre) {
    errors.genre = 'Please choose a genre.';
  }

  // Rule 5: rating must be a whole number from 1 to 10
  if (!values.rating.trim()) {
    errors.rating = 'Rating is required.';
  } else {
    const rating = Number(values.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 10) {
      errors.rating = 'Rating must be a whole number from 1 to 10.';
    }
  }

  // Rule 6: synopsis length
  const synopsis = values.synopsis.trim();
  if (synopsis.length < SYNOPSIS_MIN) {
    errors.synopsis = `Synopsis must be at least ${SYNOPSIS_MIN} characters.`;
  } else if (synopsis.length > SYNOPSIS_MAX) {
    errors.synopsis = `Synopsis must be ${SYNOPSIS_MAX} characters or fewer.`;
  }

  return errors;
}

/** Converts an existing movie into form values (used to pre-fill the Edit form) */
export function movieToFormValues(movie: Movie): MovieFormValues {
  return {
    title: movie.title,
    director: movie.director,
    year: String(movie.year),
    genre: movie.genre,
    rating: String(movie.rating),
    status: movie.status,
    synopsis: movie.synopsis,
  };
}

/** Converts valid form values into the data the store expects. Call only after validation. */
export function formValuesToInput(values: MovieFormValues): MovieInput {
  return {
    title: values.title.trim(),
    director: values.director.trim(),
    year: Number(values.year),
    genre: values.genre as Genre,
    rating: Number(values.rating),
    status: values.status,
    synopsis: values.synopsis.trim(),
  };
}
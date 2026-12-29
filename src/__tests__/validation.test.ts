import { describe, expect, it } from 'vitest';
import {
  EMPTY_MOVIE_FORM,
  validateLogin,
  validateMovie,
  type MovieFormValues,
} from '../utils/validation';

const validMovie: MovieFormValues = {
  title: 'Arrival',
  director: 'Denis Villeneuve',
  year: '2016',
  genre: 'Sci-Fi',
  rating: '8',
  status: 'watched',
  synopsis: 'A linguist works to communicate with mysterious alien visitors.',
};

describe('validateMovie', () => {
  it('returns no errors for a valid movie', () => {
    expect(validateMovie(validMovie)).toEqual({});
  });

  it('reports every required field on an empty form', () => {
    const errors = validateMovie(EMPTY_MOVIE_FORM);
    expect(errors.title).toBe('Title is required.');
    expect(errors.director).toBe('Director is required.');
    expect(errors.year).toBe('Year is required.');
    expect(errors.genre).toBe('Please choose a genre.');
    expect(errors.rating).toBe('Rating is required.');
  });

  it('rejects a year outside the allowed range', () => {
    const errors = validateMovie({ ...validMovie, year: '1500' });
    expect(errors.year).toMatch(/between/);
  });

  it('rejects a rating that is not a whole number from 1 to 10', () => {
    expect(validateMovie({ ...validMovie, rating: '11' }).rating).toBeDefined();
    expect(validateMovie({ ...validMovie, rating: '7.5' }).rating).toBeDefined();
  });

  it('rejects a synopsis that is too short', () => {
    const errors = validateMovie({ ...validMovie, synopsis: 'Too short' });
    expect(errors.synopsis).toMatch(/at least/);
  });
});

describe('validateLogin', () => {
  it('accepts a valid username and password', () => {
    expect(validateLogin({ username: 'demo', password: 'watchlist123' })).toEqual({});
  });

  it('rejects a password shorter than 6 characters', () => {
    const errors = validateLogin({ username: 'demo', password: '123' });
    expect(errors.password).toBe('Password must be at least 6 characters.');
  });
});
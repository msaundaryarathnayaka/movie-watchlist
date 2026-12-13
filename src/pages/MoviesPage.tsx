import { useCallback, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import FormField from '../components/FormField';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import { useMovies } from '../hooks/useMovies';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';
import { GENRES, WATCH_STATUSES, type Movie } from '../types/movie';
import {
  DEFAULT_FILTERS,
  filterMovies,
  type MovieFilters,
  type SortOption,
} from '../utils/filterMovies';
import { getErrorMessage } from '../utils/getErrorMessage';

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'title-asc', label: 'Title (A–Z)' },
  { value: 'year-desc', label: 'Newest first' },
  { value: 'year-asc', label: 'Oldest first' },
  { value: 'rating-desc', label: 'Highest rated' },
];

function MoviesPage() {
  const location = useLocation();
  const flashMessage = (location.state as { message?: string } | null)?.message ?? null;

  // Global state (shared across pages)
  const { movies, isLoading, error, reload } = useMovies();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const removeMovie = useMovieStore((state) => state.removeMovie);

  // Local state (only this page needs it)
  const [filters, setFilters] = useState<MovieFilters>(DEFAULT_FILTERS);
  const [movieToDelete, setMovieToDelete] = useState<Movie | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(flashMessage);

  const visibleMovies = useMemo(() => filterMovies(movies, filters), [movies, filters]);

  const updateFilter = <K extends keyof MovieFilters>(key: K, value: MovieFilters[K]) => {
    setFilters((previous) => ({ ...previous, [key]: value }));
  };

  const handleCancelDelete = useCallback(() => setMovieToDelete(null), []);

  const handleConfirmDelete = async () => {
    if (!movieToDelete) return;
    setIsDeleting(true);
    setDeleteError(null);
    setSuccessMessage(null);
    try {
      await removeMovie(movieToDelete.id);
      setSuccessMessage(`"${movieToDelete.title}" was deleted.`);
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setIsDeleting(false);
      setMovieToDelete(null);
    }
  };

  return (
    <section>
      <PageHeader
        title="All movies"
        actions={
          isAuthenticated ? (
            <Link to="/movies/new" className="btn btn-primary">
              Add movie
            </Link>
          ) : null
        }
      />

      <p className="alert alert-info">
        Demo data: changes are kept in memory and reset when the page is refreshed.
        {!isAuthenticated && ' Log in to add, edit or delete movies.'}
      </p>

      {successMessage && (
        <p className="alert alert-success" role="status">
          {successMessage}
        </p>
      )}
      {deleteError && <ErrorMessage title="Could not delete movie" message={deleteError} />}

      {isLoading ? (
        <LoadingSpinner label="Loading movies…" />
      ) : error ? (
        <ErrorMessage message={error} onRetry={reload} />
      ) : movies.length === 0 ? (
        <EmptyState title="No movies yet" message="Your watchlist is empty." />
      ) : (
        <>
          <form className="toolbar" role="search" onSubmit={(e) => e.preventDefault()}>
            <FormField id="search" label="Search">
              {(field) => (
                <input
                  {...field}
                  type="search"
                  className="input"
                  placeholder="Title or director"
                  value={filters.search}
                  onChange={(e) => updateFilter('search', e.target.value)}
                />
              )}
            </FormField>

            <FormField id="genre-filter" label="Genre">
              {(field) => (
                <select
                  {...field}
                  className="input"
                  value={filters.genre}
                  onChange={(e) => updateFilter('genre', e.target.value as MovieFilters['genre'])}
                >
                  <option value="all">All genres</option>
                  {GENRES.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
              )}
            </FormField>

            <FormField id="status-filter" label="Status">
              {(field) => (
                <select
                  {...field}
                  className="input"
                  value={filters.status}
                  onChange={(e) =>
                    updateFilter('status', e.target.value as MovieFilters['status'])
                  }
                >
                  <option value="all">All statuses</option>
                  {WATCH_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              )}
            </FormField>

            <FormField id="sort" label="Sort by">
              {(field) => (
                <select
                  {...field}
                  className="input"
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value as SortOption)}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              )}
            </FormField>
          </form>

          <p aria-live="polite">
            Showing {visibleMovies.length} of {movies.length} movies
          </p>

          {visibleMovies.length === 0 ? (
            <EmptyState
              title="No matching movies"
              message="Try a different search or clear the filters."
              action={
                <Button variant="secondary" onClick={() => setFilters(DEFAULT_FILTERS)}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <ul className="movie-grid">
              {visibleMovies.map((movie) => (
                <li key={movie.id}>
                  <MovieCard
                    movie={movie}
                    canManage={isAuthenticated}
                    onDelete={setMovieToDelete}
                  />
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      <ConfirmDialog
        isOpen={movieToDelete !== null}
        title="Delete movie?"
        message={`Are you sure you want to delete "${movieToDelete?.title ?? ''}"? This cannot be undone.`}
        isConfirming={isDeleting}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </section>
  );
}

export default MoviesPage;
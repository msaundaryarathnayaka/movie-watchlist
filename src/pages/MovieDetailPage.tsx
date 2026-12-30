import { useCallback, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import PageHeader from '../components/PageHeader';
import StatusBadge from '../components/StatusBadge';
import { useMovies } from '../hooks/useMovies';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';
import { useMovieStore } from '../store/movieStore';
import { getErrorMessage } from '../utils/getErrorMessage';

function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { movies, isLoading, error, reload } = useMovies();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const removeMovie = useMovieStore((state) => state.removeMovie);

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const closeConfirm = useCallback(() => setIsConfirmOpen(false), []);

  if (isLoading) return <LoadingSpinner label="Loading movie…" />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <EmptyState
        title="Movie not found"
        message="This movie does not exist or may have been deleted."
        action={
          <Link to="/movies" className="btn btn-primary">
            Back to all movies
          </Link>
        }
      />
    );
  }

  const handleDelete = async () => {
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await removeMovie(movie.id);
      navigate('/movies', { state: { message: `"${movie.title}" was deleted.` } });
    } catch (err) {
      setDeleteError(getErrorMessage(err));
      setIsConfirmOpen(false);
      setIsDeleting(false);
    }
  };

  return (
    <article>
      <PageHeader
        title={movie.title}
        actions={
          isAuthenticated ? (
            <>
              <Link to={`/movies/${movie.id}/edit`} className="btn btn-secondary">
                Edit
              </Link>
              <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
                Delete
              </Button>
            </>
          ) : null
        }
      />

      {deleteError && <ErrorMessage title="Could not delete movie" message={deleteError} />}

      <div className="card">
        <StatusBadge status={movie.status} />
        <dl className="detail-list">
          <dt>Director</dt>
          <dd>{movie.director}</dd>
          <dt>Year</dt>
          <dd>{movie.year}</dd>
          <dt>Genre</dt>
          <dd>{movie.genre}</dd>
          <dt>My rating</dt>
          <dd>{movie.rating}/10</dd>
        </dl>
        <h2>Synopsis</h2>
        <p>{movie.synopsis}</p>
      </div>

      <p>
        <Link to="/movies">
          <span aria-hidden="true">← </span>Back to all movies
        </Link>
      </p>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        title="Delete movie?"
        message={`Are you sure you want to delete "${movie.title}"? This cannot be undone.`}
        isConfirming={isDeleting}
        onConfirm={handleDelete}
        onCancel={closeConfirm}
      />
    </article>
  );
}

export default MovieDetailPage;
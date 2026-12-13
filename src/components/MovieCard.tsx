import { Link } from 'react-router-dom';
import type { Movie } from '../types/movie';
import Button from './Button';
import StatusBadge from './StatusBadge';

interface MovieCardProps {
  movie: Movie;
  canManage?: boolean;
  onDelete?: (movie: Movie) => void;
}

function MovieCard({ movie, canManage = false, onDelete }: MovieCardProps) {
  return (
    <article className="card movie-card">
      <h2>
        <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
      </h2>
      <p className="movie-meta">
        {movie.year} · {movie.genre} · Dir. {movie.director}
      </p>
      <StatusBadge status={movie.status} />
      <p className="movie-meta">Rating: {movie.rating}/10</p>

      {canManage && (
        <div className="btn-group">
          <Link
            to={`/movies/${movie.id}/edit`}
            className="btn btn-secondary"
            aria-label={`Edit ${movie.title}`}
          >
            Edit
          </Link>
          <Button
            variant="danger"
            onClick={() => onDelete?.(movie)}
            aria-label={`Delete ${movie.title}`}
          >
            Delete
          </Button>
        </div>
      )}
    </article>
  );
}

export default MovieCard;
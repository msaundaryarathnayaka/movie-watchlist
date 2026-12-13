import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieCard from '../components/MovieCard';
import { useMovies } from '../hooks/useMovies';
import { selectIsAuthenticated, useAuthStore } from '../store/authStore';

function HomePage() {
  const { movies, isLoading, error, reload } = useMovies();
  const isAuthenticated = useAuthStore(selectIsAuthenticated);
  const user = useAuthStore((state) => state.user);

  const stats = useMemo(
    () => [
      { label: 'Total movies', value: movies.length },
      { label: 'Watched', value: movies.filter((m) => m.status === 'watched').length },
      { label: 'Watching', value: movies.filter((m) => m.status === 'watching').length },
      { label: 'Want to watch', value: movies.filter((m) => m.status === 'want-to-watch').length },
    ],
    [movies],
  );

  const recentMovies = movies.slice(0, 3);

  return (
    <>
      <section className="hero">
        <h1>Your Movie Watchlist</h1>
        <p>
          {isAuthenticated && user ? `Welcome back, ${user.displayName}! ` : ''}
          Keep track of the films you want to watch, are watching and have watched.
        </p>
        <div className="btn-group">
          <Link to="/movies" className="btn btn-primary">
            Browse movies
          </Link>
          {isAuthenticated ? (
            <Link to="/movies/new" className="btn btn-secondary">
              Add a movie
            </Link>
          ) : (
            <Link to="/login" className="btn btn-secondary">
              Log in to manage
            </Link>
          )}
        </div>
      </section>

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading">At a glance</h2>

        {isLoading ? (
          <LoadingSpinner label="Loading your watchlist…" />
        ) : error ? (
          <ErrorMessage message={error} onRetry={reload} />
        ) : (
          <>
            <div className="stats">
              {stats.map((stat) => (
                <div key={stat.label} className="card">
                  <p className="stat-value">{stat.value}</p>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>

            {recentMovies.length > 0 && (
              <>
                <h2>Recently added</h2>
                <ul className="movie-grid">
                  {recentMovies.map((movie) => (
                    <li key={movie.id}>
                      <MovieCard movie={movie} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </section>
    </>
  );
}

export default HomePage;
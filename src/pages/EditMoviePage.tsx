import { Link, useNavigate, useParams } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieForm from '../components/MovieForm';
import PageHeader from '../components/PageHeader';
import { useMovies } from '../hooks/useMovies';
import { useMovieStore } from '../store/movieStore';
import { formValuesToInput, movieToFormValues, type MovieFormValues } from '../utils/validation';

function EditMoviePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const editMovie = useMovieStore((state) => state.editMovie);
  const { movies, isLoading, error, reload } = useMovies();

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

  const handleSubmit = async (values: MovieFormValues) => {
    const updated = await editMovie({ ...formValuesToInput(values), id: movie.id });
    navigate('/movies', { state: { message: `"${updated.title}" was updated.` } });
  };

  return (
    <section>
      <PageHeader title={`Edit: ${movie.title}`} />
      <MovieForm
        key={movie.id}
        initialValues={movieToFormValues(movie)}
        submitLabel="Save changes"
        submittingLabel="Saving…"
        onSubmit={handleSubmit}
        onCancel={() => navigate(-1)}
      />
    </section>
  );
}

export default EditMoviePage;
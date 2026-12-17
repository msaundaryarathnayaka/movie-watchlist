import { useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import MovieForm from '../components/MovieForm';
import PageHeader from '../components/PageHeader';
import { useMovies } from '../hooks/useMovies';
import { useMovieStore } from '../store/movieStore';
import { EMPTY_MOVIE_FORM, formValuesToInput, type MovieFormValues } from '../utils/validation';

function AddMoviePage() {
  const navigate = useNavigate();
  const addMovie = useMovieStore((state) => state.addMovie);

  // Make sure the JSON is loaded first, so a new movie is not overwritten by a later fetch
  const { isLoading, error, reload } = useMovies();

  const handleSubmit = async (values: MovieFormValues) => {
    const created = await addMovie(formValuesToInput(values));
    navigate('/movies', { state: { message: `"${created.title}" was added.` } });
  };

  return (
    <section>
      <PageHeader title="Add a movie" />
      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={reload} />
      ) : (
        <MovieForm
          initialValues={EMPTY_MOVIE_FORM}
          submitLabel="Add movie"
          submittingLabel="Adding…"
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      )}
    </section>
  );
}

export default AddMoviePage;
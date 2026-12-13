import { useParams } from 'react-router-dom';

function MovieDetailPage() {
  const { id } = useParams<{ id: string }>();

  return (
    <section>
      <h1>Movie details</h1>
      <p>Showing movie with id: {id}</p>
    </section>
  );
}

export default MovieDetailPage;
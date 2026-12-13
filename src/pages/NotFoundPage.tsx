import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="card empty-state">
      <h1>404 – Page not found</h1>
      <p>Sorry, the page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Go to home page
      </Link>
    </section>
  );
}

export default NotFoundPage;
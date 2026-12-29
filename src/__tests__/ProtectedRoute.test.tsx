import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it } from 'vitest';
import ProtectedRoute from '../components/ProtectedRoute';
import { useAuthStore } from '../store/authStore';

function renderAddMovieRoute() {
  render(
    <MemoryRouter initialEntries={['/movies/new']}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/movies/new" element={<p>Add movie form</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

const demoUser = { username: 'demo', displayName: 'Demo User' };

describe('ProtectedRoute', () => {
  beforeEach(() => {
    useAuthStore.setState({ token: null, user: null, expiresAt: null });
  });

  it('redirects to the login page when the user is not logged in', () => {
    renderAddMovieRoute();
    expect(screen.getByText('Login page')).toBeInTheDocument();
    expect(screen.queryByText('Add movie form')).not.toBeInTheDocument();
  });

  it('shows the protected page when the user is logged in', () => {
    useAuthStore.setState({ token: 'test-token', user: demoUser, expiresAt: Date.now() + 60_000 });
    renderAddMovieRoute();
    expect(screen.getByText('Add movie form')).toBeInTheDocument();
  });

  it('redirects to login when the token has expired', () => {
    useAuthStore.setState({ token: 'old-token', user: demoUser, expiresAt: Date.now() - 1000 });
    renderAddMovieRoute();
    expect(screen.getByText('Login page')).toBeInTheDocument();
  });
});

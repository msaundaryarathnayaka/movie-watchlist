import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

interface NavItem {
  to: string;
  label: string;
  end: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', end: true },
  { to: '/movies', label: 'Movies', end: true },
  { to: '/movies/new', label: 'Add movie', end: false },
  { to: '/login', label: 'Log in', end: false },
];

function Layout() {
  // Local UI state: only this component cares whether the mobile menu is open
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  const skipToContent = () => {
    document.getElementById('main-content')?.focus();
  };

  return (
    <div className="app-shell">
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to main content
      </button>

      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span aria-hidden="true">🎬 </span>Movie Watchlist
          </Link>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-controls="main-nav"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>

          <nav
            id="main-nav"
            aria-label="Main navigation"
            className={isMenuOpen ? 'site-nav open' : 'site-nav'}
          >
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} className="nav-link" onClick={closeMenu}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" className="site-main container" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>Movie Watchlist · 5COSC026W Coursework · Demo data only</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
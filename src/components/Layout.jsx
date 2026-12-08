
import { NavLink, Outlet } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  const linkStyle = ({ isActive }) =>
    `font-medium transition hover:text-primary ${
      isActive ? 'text-primary' : 'text-muted'
    }`;

  return (
    <>
      <header className="border-b border-line bg-surface">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">

          <span className="mr-auto text-lg font-bold text-fg">
            frontend-lab
          </span>

          <NavLink to="/" className={linkStyle}>
            Home
          </NavLink>

          <NavLink to="/users" className={linkStyle}>
            Users
          </NavLink>

          {user ? (
            <button
              onClick={logout}
              className="rounded-card bg-primary px-4 py-2 text-primary-contrast hover:opacity-90"
            >
              Logout ({user.name})
            </button>
          ) : (
            <NavLink to="/login" className={linkStyle}>
              Login
            </NavLink>
          )}

          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="rounded-card border border-line bg-surface px-3 py-2 hover:bg-bg"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

        </nav>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">
        <Outlet />
      </main>
    </>
  );
}

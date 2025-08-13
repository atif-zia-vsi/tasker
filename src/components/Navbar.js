import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useTasks } from '../context/TaskContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { tasks } = useTasks();
  const navigate = useNavigate();

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-animate ${
        theme === 'dark' ? 'navbar-dark bg-dark' : 'navbar-light bg-white shadow-sm'
      }`}
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center brand-bounce"
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
        >
          <div
            className="logo rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
            style={{ width: 36, height: 36, fontWeight: 700 }}
          >
            Z
          </div>
          <span className="ms-2">Zia Tasker</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link nav-underline" to="/">
                Dashboard
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-underline" to="/tasks">
                Tasks <span className="badge bg-secondary ms-1">{tasks.length}</span>
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link nav-underline" to="/settings">
                Settings
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center">
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => navigate('/tasks')}
            >
              Go to Tasks
            </button>
            <button
              className={`btn theme-toggle-btn ${
                theme === 'dark' ? 'btn-light' : 'btn-dark'
              }`}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default React.memo(Navbar);

import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav
      className="navbar navbar-expand-lg bg-dark"
      style={{ position: 'sticky', top: 0, zIndex: 1030 }}
    >
      <div className="container-fluid">
        <NavLink
          className="navbar-brand text-white"
          to="/"
          style={{
            fontWeight: 900,
            fontFamily: "'Lobster', cursive",
            fontSize: '2rem',
          }}
        >
          {props.title}
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `nav-link fw-bold ${isActive ? 'text-warning' : 'text-white'}`
                }
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-link fw-bold ${isActive ? 'text-warning' : 'text-white'}`
                }
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/suggestions"
                className={({ isActive }) =>
                  `nav-link fw-bold ${isActive ? 'text-warning' : 'text-white'}`
                }
              >
                Give Suggestion
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  title: PropTypes.string.isRequired,
  aboutText: PropTypes.string.isRequired,
};

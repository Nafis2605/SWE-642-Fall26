/*
 * Author: Fahim Arsad Nafis
 * SWE 642 - Assignment 4
 *
 * Top navigation bar shown on every page. It highlights the current page and opens and closes
 * the menu on small screens.
 */

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  // true while the phone menu is open. Changing it makes React draw the navbar again.
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-gmu-green sticky-top">
      <div className="container">
        <Link className="navbar-brand text-gmu-gold" to="/" onClick={closeMenu}>Mason CS</Link>
        <button className="navbar-toggler" type="button" aria-controls="mainNav" aria-label="Toggle navigation"
                aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={'collapse navbar-collapse' + (menuOpen ? ' show' : '')} id="mainNav">
          {/* NavLink adds the "active" class to the link of the page we are on.
              "end" on Home stops it from matching every address that starts with "/". */}
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end onClick={closeMenu}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/survey" onClick={closeMenu}>Student Survey</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/surveys" onClick={closeMenu}>List All Surveys</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

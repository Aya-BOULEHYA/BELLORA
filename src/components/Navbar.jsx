
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="announcement">
        LIVRAISON OFFERTE DÈS 600 MAD · LA BEAUTÉ SANS FRONTIÈRES
      </div>

      <nav className="nav-container">
        <Link to="/" className="logo">
          <span>BELLORA</span>
          <small>Beauty. Class. Elegance.</small>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>
            Accueil
          </NavLink>

          <NavLink to="/boutique">
            Boutique
          </NavLink>

          <a href="#about">À propos</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-icons">
          <button type="button" aria-label="Recherche">⌕</button>

          <button type="button" aria-label="Compte">♙</button>

          <Link to="/panier" className="nav-bag" aria-label="Panier">
            ♧ <span>(2)</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

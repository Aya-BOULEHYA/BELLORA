import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { count } = useCart();

  return (
    <>
      <div className="announcement">
        LIVRAISON OFFERTE DÈS 600 MAD · LA BEAUTÉ SANS FRONTIÈRES
      </div>

      <header className="header">
        <Link to="/" className="logo">
          BELLORA
          <span>Beauty. Class. Elegance.</span>
        </Link>

        <nav>
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/boutique">Boutique</NavLink>
          <a href="/#about">À propos</a>
          <a href="mailto:contact@bellora.ma">Contact</a>
        </nav>

        <div className="head-icons">
          <Link to="/boutique" aria-label="Rechercher">
            <Search />
          </Link>

          <Link to="/panier" className="bag" aria-label="Panier">
            <ShoppingBag />
            <small>{count}</small>
          </Link>
        </div>
      </header>
    </>
  );
}
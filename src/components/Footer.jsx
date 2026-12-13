import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="footer-grid">
        <div>
          <div className="footer-logo">BELLORA</div>
          <p>Beauty. Class. Elegance.</p>
          <p>
            La beauté choisie avec soin. Des essentiels raffinés
            pour elle, pour lui, pour vous.
          </p>
        </div>

        <div>
          <b>EXPLORER</b>
          <Link to="/boutique?univers=Femme">Femme</Link>
          <Link to="/boutique?univers=Homme">Homme</Link>
          <Link to="/boutique?univers=Unisexe">Unisexe</Link>
          <Link to="/boutique">Tous les produits</Link>
        </div>

        <div>
          <b>À VOTRE ÉCOUTE</b>
          <a href="mailto:contact@bellora.ma">Contactez-nous</a>
          <span>Livraison & retours</span>
          <span>Questions fréquentes</span>
          <Link to="/panier">Mon panier</Link>
        </div>

        <div>
          <b>LA MAISON</b>
          <a href="mailto:contact@bellora.ma">Notre histoire</a>
          <span>Nos engagements</span>
          <a href="mailto:contact@bellora.ma">contact@bellora.ma</a>
          <span>Instagram · Pinterest</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 BELLORA. Tous droits réservés.</span>
        <span>Confidentialité · Conditions générales</span>
      </div>
    </footer>
  );
}
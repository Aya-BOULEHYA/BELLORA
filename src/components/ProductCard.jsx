import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();

  return (
    <article className="product-card">
      <Link
        to={`/produit/${product.id}`}
        className="product-photo"
      >
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />

        <span className="photo-fallback">BELLORA</span>

        {product.tag && <small>{product.tag}</small>}
      </Link>

      <div className="product-meta">
        {product.category} · {product.format}
      </div>

      <Link
        to={`/produit/${product.id}`}
        className="product-name"
      >
        {product.name}
      </Link>

      <b>{product.price} MAD</b>

      <button
        className="outline-btn"
        onClick={() => add(product)}
      >
        Ajouter au panier ＋
      </button>
    </article>
  );
}
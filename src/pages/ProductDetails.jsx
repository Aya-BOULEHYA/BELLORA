import { useState } from "react";
import {
  Link,
  useParams,
  useNavigate
} from "react-router-dom";
import { Plus, Minus } from "lucide-react";

import products from "../data/products";
import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (p) => p.id === Number(id)
  );

  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(
    product?.colors?.[0] || ""
  );
  const [open, setOpen] = useState("conseil");

  const { add } = useCart();

  if (!product) {
    return (
      <main className="page-shell">
        <h1>Produit introuvable</h1>
        <Link to="/boutique">Retour à la boutique</Link>
      </main>
    );
  }

  return (
    <main className="page-shell detail-page">
      <div className="breadcrumb">
        <Link to="/">Accueil</Link> /{" "}
        <Link to="/boutique">Boutique</Link> /{" "}
        {product.category} / {product.name}
      </div>

      <div className="detail-grid">
        <div>
          <div className="detail-photo">
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <span className="photo-fallback">BELLORA</span>

            {product.tag && <small>{product.tag}</small>}
          </div>

          <div className="thumb-row">
            {[1, 2, 3, 4].map((number) => (
              <div key={number}>
                <img
                  src={product.image}
                  alt={`${product.name} ${number}`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="photo-fallback">
                  {number}
                </span>
              </div>
            ))}
          </div>
        </div>

        <section className="detail-info">
          <small>
            LE RITUEL BELLORA · {product.category.toUpperCase()}
          </small>

          <h1>{product.name}</h1>

          <em>
            Une touche délicate pour révéler toute votre beauté.
          </em>

          <h2>{product.price} MAD</h2>

          <hr />

          <p>{product.description}</p>

          {product.colors.length > 0 && (
            <div className="color-choice">
              <span>
                Teinte : <b>{color}</b>
              </span>

              <div>
                {product.colors.map((c) => (
                  <button
                    className={color === c ? "selected" : ""}
                    onClick={() => setColor(c)}
                    key={c}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="detail-tags">
            <span>{product.category}</span>
            <span>{product.universe}</span>
          </div>

          <small>FORMAT　{product.format}</small>

          <div className="buy-row">
            <div className="qty">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                aria-label="Diminuer la quantité"
              >
                <Minus size={14} />
              </button>

              {qty}

              <button
                onClick={() => setQty(qty + 1)}
                aria-label="Augmenter la quantité"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              className="primary-btn"
              onClick={() => {
                add(product, qty);
                navigate("/panier");
              }}
            >
              Ajouter au panier →
            </button>
          </div>

          <p className="availability">
            Produit présenté dans la collection BELLORA.
          </p>

          {[
            ["conseil", "Le conseil BELLORA", product.benefits],
            [
              "livraison",
              "Livraison & retours",
              [
                "Livraison offerte dès 600 MAD.",
                "Paiement à la livraison disponible.",
                "Contactez-nous pour toute question."
              ]
            ]
          ].map(([key, title, items]) => (
            <div className="accordion" key={key}>
              <button
                onClick={() =>
                  setOpen(open === key ? "" : key)
                }
              >
                {title}
                <span>{open === key ? "−" : "+"}</span>
              </button>

              {open === key && (
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      </div>

      <section className="recommend">
        <h2>Prolongez votre rituel</h2>

        <div className="products-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </main>
  );
}
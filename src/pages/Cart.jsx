import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCart } from "../context/CartContext";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

export default function Cart() {
  const {
    cart,
    update,
    remove,
    subtotal,
    shipping,
    total
  } = useCart();

  return (
    <main className="page-shell">
      <div className="breadcrumb">Accueil / Mon panier</div>

      <div className="cart-title">
        <div>
          <h1>Mon Panier</h1>
          <p>Vos essentiels, choisis pour vous.</p>
        </div>

        <div className="steps">
          01 Panier　────　02 Livraison　────　03 Confirmation
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Votre panier est encore vide.</h2>
          <p>
            Découvrez les essentiels BELLORA qui vous ressemblent.
          </p>

          <Link className="primary-btn" to="/boutique">
            Continuer mes achats →
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-layout">
            <section className="cart-list">
              <div className="cart-labels">
                <span>PRODUIT</span>
                <span>QUANTITÉ</span>
                <span>TOTAL</span>
              </div>

              {cart.map((product) => (
                <article className="cart-item" key={product.id}>
                  <div className="cart-product">
                    <div className="cart-photo">
                      <img
                        src={product.image}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                      <span className="photo-fallback">B</span>
                    </div>

                    <div>
                      <Link to={`/produit/${product.id}`}>
                        {product.name}
                      </Link>

                      <small>
                        {product.category} · {product.format}
                      </small>

                      <small>{product.price} MAD</small>

                      <button
                        className="remove-btn"
                        onClick={() => remove(product.id)}
                      >
                        <Trash2 size={13} />
                        Retirer
                      </button>
                    </div>
                  </div>

                  <div className="qty">
                    <button
                      onClick={() =>
                        update(product.id, product.quantity - 1)
                      }
                    >
                      <Minus size={13} />
                    </button>

                    {product.quantity}

                    <button
                      onClick={() =>
                        update(product.id, product.quantity + 1)
                      }
                    >
                      <Plus size={13} />
                    </button>
                  </div>

                  <b>
                    {product.price * product.quantity} MAD
                  </b>
                </article>
              ))}

              <Link className="text-link" to="/boutique">
                ← Continuer mes achats
              </Link>

              <div className="shipping-note">
                <h3>
                  {shipping === 0
                    ? "Votre livraison est offerte."
                    : `Plus que ${600 - subtotal} MAD pour la livraison offerte.`}
                </h3>

                <p>
                  Livraison offerte dès 600 MAD.
                </p>
              </div>
            </section>

            <aside className="summary">
              <h2>Votre commande</h2>

              <div>
                <span>
                  Sous-total ·{" "}
                  {cart.reduce(
                    (sum, p) => sum + p.quantity,
                    0
                  )}{" "}
                  article(s)
                </span>

                <b>{subtotal} MAD</b>
              </div>

              <div>
                <span>Livraison</span>
                <b>
                  {shipping === 0
                    ? "Offerte"
                    : `${shipping} MAD`}
                </b>
              </div>

              <hr />

              <div className="summary-total">
                <span>Total</span>
                <b>{total} MAD</b>
              </div>

              <small>Taxes incluses</small>

              <Link className="primary-btn full" to="/checkout">
                Passer la commande →
              </Link>

              <p className="secure-note">
                Paiement à la livraison disponible.
              </p>

              <div className="payment-note">
                Paiement à la livraison
              </div>
            </aside>
          </div>

          <section className="recommend">
            <h2>Une dernière touche à votre rituel</h2>

            <div className="products-grid">
              {products
                .filter(
                  (p) => !cart.some((c) => c.id === p.id)
                )
                .slice(0, 4)
                .map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}
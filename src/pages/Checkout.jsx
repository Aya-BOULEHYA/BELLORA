import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const {
    cart,
    subtotal,
    shipping,
    total,
    clear
  } = useCart();

  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    phone: "",
    address: "",
    extra: "",
    city: "",
    postal: ""
  });

  const [payment, setPayment] = useState("delivery");
  const [accepted, setAccepted] = useState(false);
  const [done, setDone] = useState(false);

  const change = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submit = (e) => {
    e.preventDefault();

    if (!accepted) {
      return;
    }

    setDone(true);
    clear();
  };

  if (cart.length === 0 && !done) {
    return (
      <main className="page-shell empty-cart">
        <h1>Votre panier est vide.</h1>

        <Link className="primary-btn" to="/boutique">
          Retour à la boutique
        </Link>
      </main>
    );
  }

  if (done) {
    return (
      <main className="page-shell confirmation">
        <small>BELLORA · MERCI POUR VOTRE CONFIANCE</small>

        <h1>Votre commande est confirmée.</h1>

        <p>
          Merci pour votre commande. Ceci est une confirmation
          de démonstration : aucun paiement réel ni envoi de
          commande n’est effectué par ce site.
        </p>

        <Link className="primary-btn" to="/boutique">
          Retourner à la boutique →
        </Link>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="breadcrumb">
        Accueil / <Link to="/panier">Mon panier</Link> / Commande
      </div>

      <div className="cart-title">
        <div>
          <h1>Finaliser ma commande</h1>
          <p>
            Plus que quelques détails avant votre prochain rituel.
          </p>
        </div>

        <div className="steps">
          01 Panier　────　02 Livraison　────　03 Confirmation
        </div>
      </div>

      <form className="checkout-layout" onSubmit={submit}>
        <section className="checkout-form">
          <h2>01　Vos coordonnées</h2>

          <div className="form-grid">
            <label>
              Prénom *
              <input
                required
                name="first"
                value={form.first}
                onChange={change}
                placeholder="Votre prénom"
              />
            </label>

            <label>
              Nom *
              <input
                required
                name="last"
                value={form.last}
                onChange={change}
                placeholder="Votre nom"
              />
            </label>

            <label>
              Adresse e-mail *
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={change}
                placeholder="vous@exemple.ma"
              />
            </label>

            <label>
              Téléphone *
              <input
                required
                type="tel"
                name="phone"
                value={form.phone}
                onChange={change}
                placeholder="+212 6 00 00 00 00"
              />
            </label>
          </div>

          <hr />

          <h2>02　Adresse de livraison</h2>

          <div className="form-grid">
            <label className="wide">
              Adresse *
              <input
                required
                name="address"
                value={form.address}
                onChange={change}
                placeholder="Numéro, rue, quartier"
              />
            </label>

            <label className="wide">
              Complément d’adresse
              <input
                name="extra"
                value={form.extra}
                onChange={change}
                placeholder="Appartement, étage, résidence (facultatif)"
              />
            </label>

            <label>
              Ville *
              <input
                required
                name="city"
                value={form.city}
                onChange={change}
                placeholder="Ex. Laâyoune"
              />
            </label>

            <label>
              Code postal *
              <input
                required
                name="postal"
                value={form.postal}
                onChange={change}
                placeholder="Ex. 70000"
              />
            </label>
          </div>

          <div className="country-row">
            Pays : Maroc
            <span>Livraison partout au Maroc</span>
          </div>

          <div className="delivery-option">
            <b>◉　Livraison à domicile</b>
            <small>Frais calculés selon le montant du panier.</small>
            <b>
              {shipping === 0 ? "Offerte" : `${shipping} MAD`}
            </b>
          </div>

          <hr />

          <h2>03　Mode de paiement</h2>

          <label className="payment-option">
            <input
              type="radio"
              checked={payment === "delivery"}
              onChange={() => setPayment("delivery")}
            />

            <span>
              <b>Paiement à la livraison</b>
              <small>
                Réglez votre commande à sa réception.
              </small>
            </span>
          </label>

          <label className="payment-option">
            <input
              type="radio"
              checked={payment === "card"}
              onChange={() => setPayment("card")}
            />

            <span>
              <b>Carte bancaire</b>
              <small>
                Option de démonstration uniquement. Aucun paiement
                bancaire n'est effectué.
              </small>
            </span>
          </label>

          <p className="privacy-note">
            Vos données personnelles sont utilisées uniquement
            pour cette démonstration.
          </p>
        </section>

        <aside className="summary checkout-summary">
          <h2>Votre commande</h2>

          <p>
            {cart.reduce((sum, p) => sum + p.quantity, 0)}
            {" "}essentiel(s) dans votre panier
          </p>

          {cart.map((p) => (
            <div className="checkout-product" key={p.id}>
              <span>
                {p.name} · Qté {p.quantity}
              </span>

              <b>{p.price * p.quantity} MAD</b>
            </div>
          ))}

          <hr />

          <div>
            <span>Sous-total</span>
            <b>{subtotal} MAD</b>
          </div>

          <div>
            <span>Livraison à domicile</span>
            <b>
              {shipping === 0 ? "Offerte" : `${shipping} MAD`}
            </b>
          </div>

          <hr />

          <div className="summary-total">
            <span>Total à régler</span>
            <b>{total} MAD</b>
          </div>

          <small>
            {payment === "delivery"
              ? "Paiement à la livraison"
              : "Paiement carte non actif"}
          </small>

          <label className="accept">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />

            J’accepte les conditions générales de vente et
            la politique de confidentialité. *
          </label>

          <button className="primary-btn full" type="submit">
            Confirmer la commande →
          </button>

          <p className="secure-note">
            Cette commande est une simulation pour le projet.
          </p>

          <em>
            Merci de faire entrer BELLORA dans votre quotidien.
          </em>
        </aside>
      </form>
    </main>
  );
}
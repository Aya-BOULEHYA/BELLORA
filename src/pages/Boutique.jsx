
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const groups = [
  {
    name: "Femme",
    cats: [
      ["Maquillage", "cat-maquillage.jpg"],
      ["Soins de la peau", "cat-skincare.jpg"],
      ["Soins des cheveux", "cat-cheveux.jpg"],
      ["Parfums", "cat-parfums.jpg"]
    ]
  },
  {
    name: "Homme",
    cats: [
      ["Soins de la barbe", "cat-barbe.jpg"],
      ["Rasoirs", "cat-rasoirs.jpg"],
      ["Tondeuse électrique", "cat-tondeuse.jpg"],
      ["Parfums", "cat-parfums-homme.jpg"]
    ]
  },
  {
    name: "Unisexe",
    cats: [
      ["Nettoyants", "cat-nettoyants.jpg"],
      ["Hydratation", "cat-hydratation.jpg"],
      ["Écran solaire", "cat-solaire.jpg"],
      ["Parfums mixtes", "cat-mixtes.jpg"]
    ]
  }
];

export default function Boutique() {
  const [params, setParams] = useSearchParams();

  const [universe, setUniverse] = useState(
    params.get("univers") || "Tous"
  );
  const [category, setCategory] = useState("Tous");
  const [query, setQuery] = useState("");
  const [max, setMax] = useState(800);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesUniverse =
        universe === "Tous" || p.universe === universe;
      const matchesCategory =
        category === "Tous" || p.category === category;
      const matchesPrice = p.price <= max;
      const matchesSearch =
        p.name.toLowerCase().includes(query.toLowerCase());

      return matchesUniverse && matchesCategory &&
        matchesPrice && matchesSearch;
    });
  }, [universe, category, max, query]);

  const chooseUniverse = (value) => {
    setUniverse(value);
    setParams(value === "Tous" ? {} : { univers: value });
    setCategory("Tous");
  };

  const resetFilters = () => {
    chooseUniverse("Tous");
    setCategory("Tous");
    setMax(800);
    setQuery("");
  };

  const visibleGroups = groups.filter(
    (group) => universe === "Tous" || group.name === universe
  );

  const showCategories =
    category === "Tous" && query.trim() === "";

  return (
    <main className="page-shell">
      <div className="page-title">
        <div>
          <small>LA COLLECTION BELLORA</small>
          <h1>Notre Boutique</h1>
          <p>Des essentiels choisis pour sublimer chaque jour.</p>
        </div>
        <em>
          La beauté n’a pas de genre.
          <br />
          Seulement votre signature.
        </em>
      </div>

      <div className="breadcrumb">Accueil / Boutique</div>

      <div className="shop-layout">
        <aside className="filters">
          <div className="filter-title">
            Filtrer par
            <button onClick={resetFilters}>Réinitialiser</button>
          </div>

          <b>UNIVERS</b>

          {["Tous", "Femme", "Homme", "Unisexe"].map((x) => (
            <label className="checkline" key={x}>
              <input
                type="radio"
                checked={universe === x}
                onChange={() => chooseUniverse(x)}
              />
              {x === "Tous" ? "Tous les univers" : x}
            </label>
          ))}

          <hr />

          <b>CATÉGORIES</b>

          <button
            className={category === "Tous" ? "cat-filter active" : "cat-filter"}
            onClick={() => setCategory("Tous")}
          >
            Toutes les catégories
            <span>
              {products.filter(p =>
                universe === "Tous" || p.universe === universe
              ).length}
            </span>
          </button>

          {[
            ...new Set(
              products
                .filter(p => universe === "Tous" || p.universe === universe)
                .map(p => p.category)
            )
          ].map((x) => (
            <button
              className={category === x ? "cat-filter active" : "cat-filter"}
              key={x}
              onClick={() => setCategory(x)}
            >
              {x}
              <span>
                {products.filter(p =>
                  p.category === x &&
                  (universe === "Tous" || p.universe === universe)
                ).length}
              </span>
            </button>
          ))}

          <hr />

          <b>PRIX</b>
          <input
            className="price-range"
            type="range"
            min="0"
            max="800"
            step="10"
            value={max}
            onChange={(e) => setMax(Number(e.target.value))}
          />

          <div className="price-label">
            <span>0 MAD</span>
            <span>{max} MAD</span>
          </div>

          <div className="ritual-box">
            <h3>Votre rituel idéal ?</h3>
            <p>Un doute sur un soin ? Nous sommes à votre écoute.</p>
            <a href="mailto:contact@bellora.ma">
              Contactez-nous →
            </a>
          </div>
        </aside>

        <section className="shop-content">
          <div className="search-row">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un produit…"
            />
            <span>{filtered.length} produit(s)</span>
          </div>

          {showCategories && (
            <div className="category-groups">
              {visibleGroups.map((group) => (
                <section className="category-group" key={group.name}>
                  <h2>{group.name}</h2>

                  <div className="category-grid">
                    {group.cats.map(([cat, img]) => (
                      <button
                        key={cat + group.name}
                        className="category-tile"
                        onClick={() => setCategory(cat)}
                      >
                        <div>
                          <img
                            src={`/images/${img}`}
                            alt={cat}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                          />
                          <span className="photo-fallback">{cat}</span>
                        </div>
                        <b>{cat}</b>
                        <small>
                          {products.filter(p =>
                            p.category === cat && p.universe === group.name
                          ).length} produits
                        </small>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}

          {!showCategories && (
            <>
              <div className="results-heading">
                <h2>{category === "Tous" ? "Résultats" : category}</h2>
                <button onClick={() => {
                  setCategory("Tous");
                  setQuery("");
                }}>
                  Retour aux catégories
                </button>
              </div>

              <div className="products-grid">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {filtered.length === 0 && (
                <p className="empty-msg">
                  Aucun produit ne correspond à votre recherche.
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}

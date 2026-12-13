import { Link } from "react-router-dom";

export default function Home() {
  const universes = [
    {
      name: "Femme",
      image: "femme.jpg",
      description: "L’élégance au naturel"
    },
    {
      name: "Homme",
      image: "homme.jpg",
      description: "L’essentiel, avec caractère"
    },
    {
      name: "Unisexe",
      image: "unisexe.jpg",
      description: "La beauté en liberté"
    }
  ];

  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <small>LA BEAUTÉ, EN TOUTE SINGULARITÉ</small>

          <h1>
            Révélez
            <br />
            votre beauté
          </h1>

          <p>
            Des soins précieux, des parfums singuliers.
            <br />
            Découvrez les essentiels qui vous ressemblent.
          </p>

          <Link className="primary-btn" to="/boutique">
            Découvrir la boutique →
          </Link>

          <label>POUR ELLE. POUR LUI. POUR VOUS.</label>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-soins.jpg"
            alt="Collection de soins Bellora"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="photo-fallback">
            BELLORA · BEAUTY RITUAL
          </span>
        </div>
      </section>

      <section className="univers-section">
        <div className="section-heading">
          <h2>À chacun son univers</h2>
          <p>Une beauté plurielle. Une même exigence.</p>
        </div>

        <div className="universe-grid">
          {universes.map((item) => (
            <Link
              to={`/boutique?univers=${item.name}`}
              className="universe-card"
              key={item.name}
            >
              <div className="universe-img">
                <img
                  src={`/images/${item.image}`}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="photo-fallback">
                  {item.name}
                </span>
              </div>

              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-note">
        <h2>La beauté n’a pas de genre.</h2>
        <p>Seulement votre signature.</p>
        <Link to="/boutique" className="text-link">
          Explorer la collection →
        </Link>
      </section>
    </main>
  );
}
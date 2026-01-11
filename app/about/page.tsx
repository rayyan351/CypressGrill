export default function About() {
  return (
    <div className="about-hero">

      <div className="about-main">
        <div className="about-text">
          <h1>Our Story</h1>
          <p>
            Cypress Grill was created from a passion for authentic New Orleans
            cuisine and genuine Southern hospitality. Our mission is simple:
            bring bold flavors, fresh ingredients, and unforgettable dining
            experiences to Austin.
          </p>
          <p>
            Every dish is crafted with care — from rich Cajun spices to seafood
            prepared just the way it should be. When you dine with us, you’re
            experiencing a piece of Louisiana.
          </p>
        </div>

        <div className="about-image">
          <img src="/images/grilled-chicken.jpg" alt="Cypress Grill" />
        </div>
      </div>

      <div className="about-highlights">
        <div className="highlight">
          <h3>Authentic Recipes</h3>
          <p>
            Our menu stays true to traditional New Orleans cooking — rich,
            soulful, and unforgettable.
          </p>
        </div>

        <div className="highlight">
          <h3>Fresh Ingredients</h3>
          <p>
            We source high-quality seafood, produce, and spices to ensure every
            dish is packed with flavor.
          </p>
        </div>

        <div className="highlight">
          <h3>Southern Hospitality</h3>
          <p>
            From the moment you walk in, you’re treated like family. That’s what
            Cypress Grill is all about.
          </p>
        </div>
      </div>

    </div>
  );
}

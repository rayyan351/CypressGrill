export default function Hero() {
  return (
    <section className="hero">

      {/* LEFT SIDE */}
      <div className="hero-box">
        <h1>Welcome to Cypress Grill</h1>
        <h2>King Cakes are here!</h2>

        <p>
          We have authentic Gambino’s King Cakes from New Orleans on sale now. You
          can walk in and buy one today (as long as we’re not temporarily sold out
          between deliveries), or you can pre-order yours to be picked up any time
          between now and Mardi Gras (Feb 17).
        </p>

        <p>
          To pre-order, call <strong>512-358-7474 (option 1)</strong> or ask your
          server for an order form.
        </p>

        <p>
          <span className="price">Traditional Cinnamon — $31.99</span><br />
          <span className="price">Cream Cheese-Filled — $42.99</span>
        </p>

        <h2>January Featured Entrée</h2>

        <p>
          <strong>Scallop Risotto</strong> — Seared sea scallops over a butternut
          squash risotto with brown butter and sage, served with garlic bread and
          parmesan crisp.
        </p>

        <p className="price">$25.99</p>
      </div>

      {/* RIGHT SIDE */}
      <div className="hero-image">
        <img src="/images/food.jpg" alt="Featured Dish" />
      </div>

    </section>
  );
}

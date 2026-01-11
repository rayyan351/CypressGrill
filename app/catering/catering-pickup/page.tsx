export default function CateringPickupPage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Catering Pick-Up</h1>

      <p className="menu-note">
        24–48 hours may be required for large orders. Please call 512-358-7474 or
        email catering@cypressgrill.net for availability and ordering information.
      </p>

      <p className="menu-note">
        Prices below are for pick-up only. See our “Catered Full-Service” menu for delivery.
        Each ½ gallon feeds approx. 6 entrée portions or 10 appetizer portions.
      </p>

      {/* DESSERTS */}
      <div className="menu-section">
        <h2>Desserts</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>New Orleans Bread Pudding</h4>
            <p>Classic Southern bread pudding served with bourbon sauce. Feeds 16–24.</p>
          </div>
          <div className="price">39.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Bourbon Chocolate Pecan Pie</h4>
            <p>Rich pecan pie blended with chocolate and bourbon. Feeds 6–8.</p>
          </div>
          <div className="price">25.99</div>
        </div>
      </div>

      {/* SOUPS & STEWS */}
      <div className="menu-section">
        <h2>Soups & Cajun Classics (½ Gallon)</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Chicken & Andouille Gumbo</h4>
            <p>Classic dark-roux gumbo with chicken and spicy Andouille sausage.</p>
          </div>
          <div className="price">35.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Shrimp & Crab Gumbo</h4>
            <p>Seafood gumbo made with shrimp, crab, okra and rich Cajun roux.</p>
          </div>
          <div className="price">41.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Jambalaya (Chicken & Andouille)</h4>
            <p>Traditional Louisiana jambalaya with seasoned chicken and sausage.</p>
          </div>
          <div className="price">40.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Crawfish Étouffée</h4>
            <p>Louisiana crawfish simmered in a rich, buttery Cajun sauce.</p>
          </div>
          <div className="price">69.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Red Beans & Rice</h4>
            <p>Creamy slow-simmered red beans over white rice. Add Andouille sausage +7.00.</p>
          </div>
          <div className="price">25.99</div>
        </div>
      </div>

      {/* APPETIZERS & TRAYS */}
      <div className="menu-section">
        <h2>Appetizers & Trays</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Boudin Balls (Dozen)</h4>
            <p>Hand-rolled Cajun pork sausage balls, fried golden and served with remoulade.</p>
          </div>
          <div className="price">16.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Muffuletta Sandwich Tray</h4>
            <p>Classic Muffuletta with meats, provolone and olive dressing. About 30 pieces.</p>
          </div>
          <div className="price">84.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Veggie Muffuletta Tray</h4>
            <p>Mushrooms, spinach, red peppers, artichokes, provolone and olive dressing.</p>
          </div>
          <div className="price">80.99</div>
        </div>
      </div>

      {/* INDIVIDUAL LUNCH TRAYS */}
      <div className="menu-section">
        <h2>Lunch-Sized Catering</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Blackened Chicken Salad</h4>
            <p>Blackened chicken breast over greens with candied pecans, carrots and tomatoes.</p>
          </div>
          <div className="price">9.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Blackened Tilapia</h4>
            <p>Served over white rice with roasted corn pico and a side salad.</p>
          </div>
          <div className="price">8.99</div>
        </div>
      </div>

    </div>
  );
}

export default function StartersPage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Starters, Sides & Kids</h1>

      {/* APPETIZERS */}
      <div className="menu-section">
        <h2>Appetizers</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Gumbo with Chicken & Andouille</h4>
            <p>Okra gumbo made with a luscious dark roux.</p>
          </div>
          <div className="price">Cup 4.99 | Bowl 8.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Seafood Gumbo</h4>
            <p>Shrimp & crab made with okra and dark roux.</p>
          </div>
          <div className="price">Cup 5.99 | Bowl 9.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Crawfish Eggrolls</h4>
            <p>Crawfish, cheddar jack & jalapeños with chipotle ranch.</p>
          </div>
          <div className="price">11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Cajun Popcorn</h4>
            <p>Fried crawfish tails with remoulade.</p>
          </div>
          <div className="price">13.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Spinach & Artichoke Dip</h4>
            <p>Spinach, garlic, parmesan & cream with wontons.</p>
          </div>
          <div className="price">8.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Boudin Balls</h4>
            <p>Homemade Cajun boudin sausage, fried golden.</p>
          </div>
          <div className="price">9.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Buttermilk Chicken Tenders</h4>
            <p>Fresh chicken fried golden, served with one side.</p>
          </div>
          <div className="price">11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Boiled Shrimp Cocktail</h4>
            <p>Half dozen Gulf shrimp with cocktail sauce & lemon.</p>
          </div>
          <div className="price">9.99</div>
        </div>
      </div>

      {/* KIDS */}
      <div className="menu-section">
        <h2>Kids Menu</h2>
        <p className="menu-note">
          All served with choice of steamed broccoli, fresh fruit or French fries.
        </p>
        <p>
          Grilled Cheese · Corndog · Kid Seafood Plate · Kid Chicken Tenders · Kid
          Grilled Chicken Plate
        </p>
      </div>

      {/* SIDES */}
      <div className="menu-section">
        <h2>Sides</h2>
        <p className="menu-note">
          All 2.99 except where listed. Add .50 for featured vegetables & Caesar salad.
        </p>
        <p>
          Garlic Mashed Potatoes · Fresh Fruit Cup · Seasoned French Fries (3.99) · Dirty Rice ·
          Side Salad · Steamed Broccoli · Fried Okra · Red Beans & Rice · Mustard Greens ·
          Garlic Cheese Grits · Side Caesar · Fresh Vegetables du jour
        </p>
      </div>

    </div>
  );
}

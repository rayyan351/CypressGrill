export default function LunchSpecials() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Weekday Lunch Specials</h1>
      <p className="menu-note" style={{ textAlign: "center", marginBottom: "40px" }}>
        Available Monday–Friday from 11:00 AM to 2:00 PM — perfect for a quick, delicious and affordable lunch.
      </p>

      <div className="menu-section">

        <div className="menu-item">
          <div className="menu-left">
            <h4>Chicken Atchafalaya</h4>
            <p>
              Breaded chicken served over white rice and topped with our famous Crawfish Étouffée.
              Served with one side and a slice of garlic bread.
            </p>
          </div>
          <div className="price">11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Blackened Tilapia</h4>
            <p>
              Blackened tilapia over white rice, topped with a roasted corn and red pepper pico de gallo.
              Served with one side and garlic bread. Also available with blackened chicken for an additional $2.50.
            </p>
          </div>
          <div className="price">7.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Lunch Seafood Platter</h4>
            <p>
              Served with one side. Choose from golden-fried Gulf shrimp, cornmeal-crusted fried catfish,
              or a combo of shrimp and catfish.
            </p>
          </div>
          <div className="price">Shrimp 9.99 | Catfish 10.99 | Combo 11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Red Beans & Rice with Sausage</h4>
            <p>
              Lunch-sized portion of our slow-simmered red beans and rice,
              served with a grilled link of andouille sausage and garlic bread.
            </p>
          </div>
          <div className="price">8.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>L’il Pot Roast Plate</h4>
            <p>
              Fresh beef chuck shoulder slow-roasted in-house until fork-tender,
              topped with homemade brown gravy. Served with garlic mashed potatoes,
              your choice of one side and garlic bread.
            </p>
          </div>
          <div className="price">10.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Petite Jambalaya</h4>
            <p>
              Chicken and andouille sausage jambalaya in a smaller lunch portion,
              served with one side and garlic bread.
            </p>
          </div>
          <div className="price">9.99</div>
        </div>

      </div>

    </div>
  );
}

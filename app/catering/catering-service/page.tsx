export default function CateringFullServicePage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Catering Full-Service</h1>

      <p className="menu-note">
        Package Deals available Monday–Friday before 3pm. Add $40 delivery for orders under $400.
        Service fees may apply for staffed events. Some items can be prepared vegetarian with
        advanced notice. Prices include disposable plates & utensils.
        Call 512-358-7474 or email catering@cypressgrill.net to order.
      </p>

      {/* PACKAGE DEALS */}
      <div className="menu-section">
        <h2>Catering Package Deals</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Lafayette</h4>
            <p>
              Chicken & Andouille Gumbo, Red Beans & Rice, Boudin Balls and a side salad with
              chipotle ranch or balsamic vinaigrette.
            </p>
          </div>
          <div className="price">16.99 / person</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Audubon</h4>
            <p>
              Blackened Chicken Salad with choice of dressing, Red Beans & Rice and Boudin Balls.
            </p>
          </div>
          <div className="price">18.99 / person</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Avery Island</h4>
            <p>
              Orleans Shrimp Salad, Chicken & Andouille Gumbo and Muffuletta sandwich wedges.
            </p>
          </div>
          <div className="price">22.99 / person</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Baton Rouge</h4>
            <p>
              Chicken & Andouille Jambalaya, Seafood Gumbo, Muffuletta wedges and a side salad.
            </p>
          </div>
          <div className="price">24.99 / person</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The New Orleans</h4>
            <p>
              Crawfish Étouffée, Chicken & Andouille Jambalaya, Boudin Balls and Muffuletta wedges.
            </p>
          </div>
          <div className="price">28.99 / person</div>
        </div>
      </div>

      {/* FULL SERVICE A LA CARTE */}
      <div className="menu-section">
        <h2>Full-Service Catering Items</h2>
        <p className="menu-note">
          Delivery and/or service fees may apply. Weekend staffed events require a $1500 food minimum.
        </p>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Boudin Balls (Dozen)</h4>
            <p>Cajun pork sausage rolled in breadcrumbs, fried golden and served with remoulade.</p>
          </div>
          <div className="price">18.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Spinach-Artichoke Dip</h4>
            <p>Creamy spinach & artichoke dip served with crispy wontons. Pint feeds 6–10.</p>
          </div>
          <div className="price">15.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Muffuletta Tray</h4>
            <p>
              Ham, mortadella, salami and provolone with olive dressing. Can be cut into
              30 mini wedges or 10 quarter sandwiches. Vegetarian option available.
            </p>
          </div>
          <div className="price">98.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Veggie Muffuletta Tray</h4>
            <p>
              Grilled mushrooms, artichokes, red peppers, spinach and provolone (vegan option available).
            </p>
          </div>
          <div className="price">94.99</div>
        </div>

        {/* HOT ENTRÉES */}
        <div className="menu-item">
          <div className="menu-left">
            <h4>Crawfish Étouffée</h4>
            <p>Our famous Louisiana crawfish stew served with white rice.</p>
          </div>
          <div className="price">App 10.99 | Entrée 20.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Chicken & Andouille Gumbo</h4>
            <p>Chicken and Cajun smoked sausage in a rich dark roux with rice.</p>
          </div>
          <div className="price">App 6.99 | Entrée 10.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Seafood Gumbo</h4>
            <p>Shrimp and crab gumbo served over white rice.</p>
          </div>
          <div className="price">App 7.99 | Entrée 13.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Jambalaya</h4>
            <p>Country-style jambalaya with chicken and Andouille sausage.</p>
          </div>
          <div className="price">App 8.99 | Entrée 14.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Red Beans & Rice</h4>
            <p>Creamy Southern-style red beans. Add Andouille sausage +1.00.</p>
          </div>
          <div className="price">5.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Atchafalaya Chicken</h4>
            <p>Blackened or fried chicken breast over rice topped with Crawfish Étouffée.</p>
          </div>
          <div className="price">21.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Blackened Chicken Salad</h4>
            <p>Fresh greens with candied pecans, carrots & tomatoes topped with blackened chicken.</p>
          </div>
          <div className="price">16.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Orleans Shrimp Salad</h4>
            <p>Seasoned shrimp with corn & red pepper pico, cheddar-jack and house dressings.</p>
          </div>
          <div className="price">18.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Side Salad</h4>
            <p>Spring greens with carrots, tomatoes and candied pecans with your choice of dressing.</p>
          </div>
          <div className="price">3.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Bread Pudding with Bourbon Sauce</h4>
            <p>Served in a 10×12.5 pan. Feeds 12–18.</p>
          </div>
          <div className="price">46.99</div>
        </div>

      </div>

    </div>
  );
}

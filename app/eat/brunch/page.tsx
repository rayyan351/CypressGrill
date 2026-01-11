export default function BrunchPage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">New Orleans Brunch</h1>
      <p className="menu-note" style={{ textAlign: "center", marginBottom: "40px" }}>
        Weekends from 8:30 AM – 2:30 PM • We proudly serve pasture-raised eggs from Vital Farms.
      </p>

      {/* BRUNCH SPECIALTIES */}
      <div className="menu-section">
        <h2>Brunch Specialties</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Creole Eggs Benedict</h4>
            <p>
              English muffin, poached eggs, Cajun tasso ham and Creole hollandaise,
              served with one side. Also available with classic hollandaise.
            </p>
          </div>
          <div className="price">11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Eggs Napoleon</h4>
            <p>
              English muffin topped with poached eggs, crawfish étouffée and
              cheddar-jack cheese, served with one side.
            </p>
          </div>
          <div className="price">17.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Loaded Biscuit</h4>
            <p>
              Open-faced buttermilk biscuit topped with Cajun tasso ham, andouille
              sausage gravy and two eggs cooked your way.
            </p>
          </div>
          <div className="price">10.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Shrimp & Grits</h4>
            <p>
              Large Gulf shrimp and andouille sausage in traditional Low Country
              gravy over garlic cheese grits.
            </p>
          </div>
          <div className="price">19.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Spanky Special</h4>
            <p>
              Sandwich with fried egg, American cheese, bacon, lettuce, tomato,
              red onion and mayo on toasted whole wheat.
            </p>
          </div>
          <div className="price">11.99</div>
        </div>
      </div>

      {/* BREAKFAST STANDARDS */}
      <div className="menu-section">
        <h2>Breakfast Standards</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Bayou Breakfast</h4>
            <p>Two scrambled eggs with your choice of three sides.</p>
          </div>
          <div className="price">11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Cajun Hash</h4>
            <p>
              Boudin and andouille sausage, Cajun tasso ham, tomato, red onion,
              jalapeño and home-fried potatoes topped with two scrambled eggs.
            </p>
          </div>
          <div className="price">13.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>French Toast</h4>
            <p>
              Custard-soaked French bread grilled golden, topped with powdered
              sugar and butter, served with syrup and one side.
            </p>
          </div>
          <div className="price">12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Buttermilk Pancakes</h4>
            <p>
              Three pancakes with one side. Add blueberries, candied pecans or
              chocolate chips for $1.00.
            </p>
          </div>
          <div className="price">10.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Build-Your-Own Omelet</h4>
            <p>
              Three-egg omelet with three ingredients of your choice. Additional
              toppings 0.99 each. Served with one side.
            </p>
          </div>
          <div className="price">10.99</div>
        </div>
      </div>

      {/* CAJUN SPECIALTIES */}
      <div className="menu-section">
        <h2>Brunch Cajun Specialties</h2>

        <div className="menu-item"><div className="menu-left"><h4>Crawfish Étouffée</h4><p>Louisiana crawfish simmered in rich roux, served with white rice and garlic bread.</p></div><div className="price">19.99</div></div>

        <div className="menu-item"><div className="menu-left"><h4>Crawfish Delight</h4><p>Half étouffée, half crispy crawfish tails with white rice, cocktail sauce and garlic bread.</p></div><div className="price">19.99</div></div>

        <div className="menu-item"><div className="menu-left"><h4>Red Beans & Rice</h4><p>Classic red beans with white rice, grilled andouille sausage and garlic bread.</p></div><div className="price">12.99</div></div>

        <div className="menu-item"><div className="menu-left"><h4>Jambalaya</h4><p>Country-style chicken and andouille jambalaya. Add two eggs for 2.50.</p></div><div className="price">12.99</div></div>

        <div className="menu-item"><div className="menu-left"><h4>Trout Meunière</h4><p>Pan-seared rainbow trout with lemon-parsley butter, white rice, one side and garlic bread.</p></div><div className="price">16.99</div></div>
      </div>

      {/* COCKTAILS */}
   {/* BRUNCH COCKTAILS & DRINKS */}
<div className="menu-section">
  <h2>Brunch Cocktails & Drinks</h2>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Infused Bloody Mary</h4>
      <p>
        House-infused vodka with chilies, shallots and garlic, served bold and savory.
        Also available as a classic Bloody Mary.
      </p>
    </div>
    <div className="price">8.00</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Mimosa</h4>
      <p>Chilled Champagne with your choice of orange, cranberry or grapefruit juice.</p>
    </div>
    <div className="price">3.50</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Bourbon Milk Punch</h4>
      <p>
        A New Orleans classic made with bourbon, milk, vanilla and nutmeg — smooth,
        creamy and lightly sweet.
      </p>
    </div>
    <div className="price">8.50</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>South Austin 49</h4>
      <p>
        Deep Eddy Ruby Red Grapefruit Vodka, fresh lemon and grapefruit, topped with Champagne.
      </p>
    </div>
    <div className="price">7.50</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Saint 75</h4>
      <p>
        Hayman’s Old Tom gin, St-Germain elderflower liqueur, fresh lemon and Champagne.
      </p>
    </div>
    <div className="price">7.50</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Jalisco Jallelujah</h4>
      <p>
        Dulce Vida Organic Blanco Tequila with grapefruit, cassis and Champagne —
        bright, crisp and refreshing.
      </p>
    </div>
    <div className="price">7.50</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Community Coffee</h4>
      <p>French Roast or Chicory Coffee, brewed strong the New Orleans way.</p>
    </div>
    <div className="price">3.49</div>
  </div>

  <div className="menu-item">
    <div className="menu-left">
      <h4>Fresh Juice</h4>
      <p>Orange, grapefruit, pineapple or cranberry.</p>
    </div>
    <div className="price">3.59</div>
  </div>
</div>


    </div>
  );
}

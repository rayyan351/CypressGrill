export default function CajunMenu() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Cajun, Specialties & Seafood</h1>

      {/* FROM THE GRILL */}
      <div className="menu-section">
        <h2>From the Grill</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Featured Fresh Fish</h4>
            <p>Fresh hand-cut fish filet grilled to perfection and served with your choice of one side. Ask your server about today’s market selection and preparation style.</p>
          </div>
          <div className="price">Market</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Atlantic Salmon</h4>
            <p>8oz fresh Atlantic salmon, grilled and topped with herb-compound butter, served over Cajun dirty rice with your choice of one side. Also available blackened.</p>
          </div>
          <div className="price">21.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Chicken Tejano</h4>
            <p>Juicy grilled chicken breast topped with fire-roasted jalapeños, crispy bacon and melted cheddar-jack cheese. Served with your choice of one side.</p>
          </div>
          <div className="price">15.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Pork Chop</h4>
            <p>Center-cut pork chop, brined for tenderness and grilled, finished with a chipotle-balsamic-honey glaze and served over garlic mashed potatoes with your choice of one side.</p>
          </div>
          <div className="price">21.99</div>
        </div>
      </div>

      {/* SEAFOOD PLATTERS */}
      <div className="menu-section">
        <h2>Seafood Platters</h2>
        <p className="menu-note">Each platter is served with your choice of any two sides.</p>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Shrimp Platter</h4>
            <p>Fresh Gulf shrimp fried golden in traditional Louisiana batter, crispy outside and juicy inside.</p>
          </div>
          <div className="price">Large 18.99 | Small 12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Catfish</h4>
            <p>Farm-raised catfish, lightly seasoned and fried to a perfect crunch, served with tartar sauce.</p>
          </div>
          <div className="price">Large 20.99 | Small 14.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Oysters</h4>
            <p>Fresh Gulf oysters, hand-breaded in classic cornmeal and fried crisp, bayou-style.</p>
          </div>
          <div className="price">Large 27.99 | Small 18.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Crawfish</h4>
            <p>Seasoned Louisiana crawfish tails battered and fried until golden and flavorful.</p>
          </div>
          <div className="price">Large 18.99 | Small 12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Seafood Combo</h4>
            <p>Choose any three seafood selections for the ultimate Cajun feast. (Oysters add $5.)</p>
          </div>
          <div className="price">23.99</div>
        </div>
      </div>

      {/* SKINNY MENU */}
      <div className="menu-section">
        <h2>Skinny Menu</h2>
        <p className="menu-note">
          Grilled, blackened or lemon-pepper seasoned. Served over white rice with fresh vegetables or your choice of side.
        </p>

        <div className="menu-item">
          <div className="menu-left"><h4>Atlantic Salmon</h4><p>8oz grilled Atlantic salmon, light and flavorful.</p></div>
          <div className="price">20.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Catfish</h4><p>8oz domestic catfish filet, grilled or blackened.</p></div>
          <div className="price">16.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Grilled Chicken Breast</h4><p>Marinated all-natural chicken breast, grilled juicy and tender.</p></div>
          <div className="price">10.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>The Protein Plate</h4><p>Double portion of grilled chicken for a high-protein meal.</p></div>
          <div className="price">17.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Shrimp Skewers</h4><p>Eight large Gulf shrimp, skewered and grilled with Cajun seasoning.</p></div>
          <div className="price">14.99</div>
        </div>
      </div>

      {/* SPECIALTIES */}
      <div className="menu-section">
        <h2>Cypress Grill Specialties</h2>

        <div className="menu-item">
          <div className="menu-left"><h4>Shrimp & Grits</h4><p>Gulf shrimp sautéed in a savory low-country gravy with andouille sausage, served over creamy cheese grits.</p></div>
          <div className="price">19.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Crawfish Relleno</h4><p>Roasted poblano stuffed with crawfish, cheddar-jack and jalapeños, breaded and fried golden, topped with cayenne-lime cream sauce.</p></div>
          <div className="price">18.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Trout Meuniere</h4><p>Pan-sautéed rainbow trout finished with lemon-parsley butter, served over white rice with one side.</p></div>
          <div className="price">16.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Chicken Fried Steak</h4><p>Hand-battered beef steak fried crisp and topped with Andouille gravy, served with garlic bread and one side.</p></div>
          <div className="price">15.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Pot Roast Plate</h4><p>Slow-roasted beef chuck smothered in homemade au jus gravy, served over garlic mashed potatoes with one side.</p></div>
          <div className="price">18.99</div>
        </div>
      </div>

      {/* CAJUN CLASSICS */}
      <div className="menu-section">
        <h2>Cajun Classics</h2>

        <div className="menu-item">
          <div className="menu-left"><h4>Red Beans & Rice</h4><p>Slow-simmered creamy red beans over fluffy white rice with a hearty link of andouille sausage.</p></div>
          <div className="price">12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Crawfish Étouffée</h4><p>Louisiana crawfish tails simmered in a rich Cajun roux, served over white rice.</p></div>
          <div className="price">19.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Crawfish Delight</h4><p>Half crawfish étouffée and half crispy fried crawfish tails, served over white rice.</p></div>
          <div className="price">19.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Jambalaya</h4><p>Country-style Cajun rice loaded with chicken, andouille sausage and bold Louisiana spices.</p></div>
          <div className="price">12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left"><h4>Atchafalaya Catfish</h4><p>Fresh catfish, fried or blackened, topped with crawfish étouffée and served over dirty rice with one side.</p></div>
          <div className="price">24.99</div>
        </div>
      </div>

    </div>
  );
}

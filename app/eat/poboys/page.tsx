export default function PoboysPage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Po’Boys & Muffulettas</h1>

      {/* PO'BOYS */}
      <div className="menu-section">
        <h2>Po’Boys</h2>
        <p className="menu-note">
          We import our Leidenheimer’s French bread straight from New Orleans.
          All Po-Boys are dressed with lettuce, tomato, pickles and mayo and served with seasoned French fries.
        </p>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Shrimp Po-Boy</h4>
            <p>The quintessential Po-Boy loaded with golden-fried Gulf shrimp, crispy and bursting with flavor.</p>
          </div>
          <div className="price">Large 14.99 | Small 9.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Oyster Po-Boy</h4>
            <p>Fresh Gulf oysters rolled in traditional cornmeal and fried crispy, bayou-style.</p>
          </div>
          <div className="price">Large 26.99 | Small 16.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Catfish Po-Boy</h4>
            <p>Lightly battered, marinated farm-raised catfish cooked up just like Maw-Maw used to make.</p>
          </div>
          <div className="price">Large 16.99 | Small 11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Blackened Chicken Po-Boy</h4>
            <p>Antibiotic-free chicken breast, blackened and dressed with creamy remoulade instead of mayo.</p>
          </div>
          <div className="price">Large 17.99 | Small 11.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Pot Roast Po-Boy</h4>
            <p>Slow-roasted beef chuck shoulder, fall-apart tender and topped with our homemade gravy. Bring your fork!</p>
          </div>
          <div className="price">Large 17.99 | Small 12.99</div>
        </div>

        <p className="menu-note">Add provolone, American or cheddar-jack cheese to any Po-Boy for $0.60.</p>
      </div>

      {/* MUFFULETTAS */}
      <div className="menu-section">
        <h2>The Muffuletta</h2>
        <p className="menu-note">
          Served hot and stacked high on Italian bread with our homemade olive dressing.
          You say Muffaletta, they say Muffalotta — we say Muffuletta.
        </p>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Cypress Grill Muffuletta</h4>
            <p>
              Ham, Genoa salami, mortadella, provolone cheese and our house-made olive dressing piled high on a round of Italian bread.
              Comes with your choice of one side. (Whole Muffuletta available — $37.99)
            </p>
          </div>
          <div className="price">Half 20.99 | Quarter 12.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Troy’s Favorite Lunch</h4>
            <p>
              A quarter Muffuletta or Veggie Muffuletta paired with a cup of our famous chicken & andouille gumbo.
              Substitute seafood gumbo for $1.
            </p>
          </div>
          <div className="price">13.99</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Veggie Muffuletta</h4>
            <p>
              Fresh organic spinach, mushrooms, red peppers and artichoke hearts with melted provolone and olive dressing on muffuletta bread.
              Comes with your choice of one side.
            </p>
          </div>
          <div className="price">Half 16.99 | Quarter 10.99</div>
        </div>

      </div>

    </div>
  );
}

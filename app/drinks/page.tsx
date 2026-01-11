import React from 'react';

export default function DrinksPage() {
  return (
    <div className="menu-page">

      <h1 className="menu-title">Drinks</h1>

      {/* HAPPY HOUR */}
      <div className="menu-section">
        <h2>Happy Hour</h2>
        <p className="menu-note">
          Every Day 3:00 p.m. – 6:30 p.m. · Wednesday 3:00 p.m. – Close
        </p>

        <div className="menu-item">
          <div className="menu-left">
            <h4>House Margaritas, Cosmos & Well Highballs</h4>
            <p>Classic cocktails made with well spirits.</p>
          </div>
          <div className="price">5.25</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Mojitos & Bloody Marys</h4>
            <p>Fresh, crisp mojitos and our signature Bloody Mary.</p>
          </div>
          <div className="price">5.25</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>All Beers & Wines (by the glass)</h4>
            <p>Enjoy $1 off during Happy Hour.</p>
          </div>
          <div className="price">$1 Off</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Select Cocktails</h4>
            <p>All Seasonal Cocktails, Sazerac, Hurricane & Barrel-Aged Old Fashioned.</p>
          </div>
          <div className="price">$2 Off</div>
        </div>
      </div>

      {/* SOUTHERN COCKTAILS */}
      <div className="menu-section">
        <h2>Southern Cocktails</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Hurricane</h4>
            <p>Myers Dark, 151 & light rums with orange juice, pineapple juice and grenadine.</p>
          </div>
          <div className="price">9.50</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>The Sazerac</h4>
            <p>Sazerac Rye, Courvoisier, Peychaud’s & Angostura bitters with a Herbsaint rinse.</p>
          </div>
          <div className="price">11.50</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Infused Bloody Mary</h4>
            <p>
              Vodka infused with jalapeños, serranos, anchos, poblanos, garlic & shallots, mixed
              with our spicy house Bloody mix. Served with pickled okra & olive.
            </p>
          </div>
          <div className="price">9.00</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Barrel-Aged Old Fashioned</h4>
            <p>
              Still Austin Bourbon with Luxardo, Herbsaint, demerara sugar and barrel bitters,
              aged 3 weeks in-house.
            </p>
          </div>
          <div className="price">14.50</div>
        </div>
      </div>

      {/* CYPRESS GRILL SPECIALTIES */}
      <div className="menu-section">
        <h2>Cypress Grill Specialties</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Ranch Water</h4>
            <p>Espolon Blanco tequila, fresh lime and Topo Chico. Optional jalapeño & Tajin rim.</p>
          </div>
          <div className="price">12.00</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Ocean Water</h4>
            <p>Aguasol Blanco tequila with fresh-squeezed lime and club soda.</p>
          </div>
          <div className="price">13.00</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Peach, Don’t Kill My Vibe</h4>
            <p>Still Austin Bourbon, peach liqueur, fresh citrus and mint-tea syrup.</p>
          </div>
          <div className="price">13.00</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Empire State of Mind</h4>
            <p>Milk-washed bourbon with lemon, simple syrup and red wine floater.</p>
          </div>
          <div className="price">14.00</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>No Glass Near the Pool</h4>
            <p>Deep Eddy Lemon vodka, muddled mint & strawberry, rosé reduction and club soda.</p>
          </div>
          <div className="price">10.00</div>
        </div>
      </div>

      {/* CLASSICS */}
      <div className="menu-section">
        <h2>Other Classics</h2>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Mojito</h4>
            <p>Light rum, fresh mint, lime, simple syrup and club soda.</p>
          </div>
          <div className="price">8.50</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Margarita</h4>
            <p>Fresh-squeezed lime, simple syrup, triple sec and tequila.</p>
          </div>
          <div className="price">7.50</div>
        </div>

        <div className="menu-item">
          <div className="menu-left">
            <h4>Mexican Martini</h4>
            <p>A large margarita finished with a splash of olive juice.</p>
          </div>
          <div className="price">9.75</div>
        </div>
      </div>

    </div>
  );
}

export default function SaladsPage() {
  return (
    <div className="menu-page">
      <h1 className="menu-title">Salads, Pastas & Desserts</h1>

      {/* SALADS */}
      <section className="menu-section">
        <h2>Salads</h2>
        <p className="menu-note">
          Ranch, Chipotle Ranch, Honey-Mustard, Raspberry-Cane Syrup Vinaigrette, Balsamic Vinaigrette, Bleu Cheese.  
          Substitute salmon for chicken +4.00
        </p>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Salmon Greek Salad</h4>
          <p>Fresh spring greens with fresh Atlantic salmon, mushrooms, kalamata olives, feta cheese, tomato and red onion. Served with your choice of dressing.</p>
          </div>
          <span>Large 22.99 | Small 15.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Vegetarian Greek Salad</h4>
          <p>Fresh spring greens with mushrooms, kalamata olives, feta cheese, tomato and red onion.</p>
          </div>
          <span>7.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Blackened Chicken Salad</h4>
          <p>Spring greens with blackened chicken, candied pecans, cherry tomatoes and carrots.</p>
          </div>
          <span>Large 15.99 | Small 9.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Chicken Club Salad</h4>
          <p>Crisp romaine lettuce topped with breaded chicken tenders, bacon crumbles, boiled egg, cheddar jack and tomato.</p>
          </div>
          <span>Large 15.99 | Small 9.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Crispy Oyster Caesar</h4>
          <p>Gulf oysters and romaine lettuce tossed in our homemade Caesar dressing and topped with crunchy croutons. Also available with chicken.</p>
          </div>
          <span>22.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">  
          <h4>Orleans Shrimp Salad</h4>
          <p>Fajita-seasoned shrimp on a bed of spring greens with roasted corn & red pepper pico, tomato, cheddar jack and crispy tortilla strips.</p>
          </div>
          <span>17.99</span>
        </div>
      </section>

      {/* PASTA */}
      <section className="menu-section">
        <h2>Pasta</h2>
        <p className="menu-note">All served with garlic bread. Like it spicy? Ask for Cajun Thunder!</p>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Shrimp Pasta Rockefeller</h4>
          <p>Gulf shrimp sautéed with garlic and white wine in a spinach & artichoke parmesan cream sauce over linguine, topped with bacon.</p>
          </div>
          <span>19.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Pasta Evangeline</h4>
          <p>Extra virgin olive oil with sautéed spinach, red peppers, mushrooms, kalamata olives, artichoke hearts and lemon over linguine topped with feta. Also available in parmesan-cream sauce.</p>
          </div>
          <span>11.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Crawfish Linguine</h4>
          <p>Sautéed crawfish tails, mushrooms, garlic and green onions in a house-made sherry parmesan cream sauce. Also available with blackened chicken.</p>
          </div>
          <span>21.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Rattlesnake Pasta</h4>
          <p>Spicy chicken and fresh jalapeños sautéed in a garlic-white wine-parmesan cream sauce tossed with linguine.</p>
          </div>
          <span>16.99</span>
        </div>
      </section>

      {/* DESSERTS */}
      <section className="menu-section">
        <h2>Desserts</h2>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Bread Pudding</h4>
          <p>Uncomplicated bliss served warm with bourbon sauce.</p>
          </div>
          <span>5.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Banana’s Foster Upside-Down Cake</h4>
          <p>Homemade cake topped with brown sugar and sliced bananas, served with dark-rum sauce, vanilla ice cream, whipped cream and streusel.</p>
          </div>
          <span>7.99</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Homemade Cobbler</h4>
          <p>Ask your server for today’s fresh-baked cobbler, topped with Austin Scoops vanilla ice cream.</p>
          </div>
          <span>Market</span>
        </div>

        <div className="menu-item">
          <div className= "menu-left">
          <h4>Bourbon Chocolate Pecan Pie</h4>
          <p>Pecans, chocolate, Kentucky bourbon, sugar and butter baked into one rich Southern classic.</p>
          </div>
          <span>5.99</span>
        </div>
      </section>
    </div>
  );
}

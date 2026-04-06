import { useState, useContext } from "react";
import { CartContext } from "../../context/CartContext";

export default function Menu() {
  const [tab, setTab] = useState("food");
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);

  const menu = {
    food: [
      { name: "Classic Veg Burger", price: 130 },
      { name: "Cheese Burst Burger", price: 150 },
      { name: "Paneer Tikka Sandwich", price: 140 },
      { name: "Grilled Cheese Sandwich", price: 120 },
      { name: "Veg Club Sandwich", price: 160 },
      { name: "French Fries", price: 90 },
      { name: "Peri Peri Fries", price: 110 },
      { name: "Veg Wrap", price: 130 },
      { name: "Paneer Wrap", price: 150 },
      { name: "Masala Maggi", price: 80 }
    ],
    drinks: [
      { name: "Cold Coffee", price: 120 },
      { name: "Iced Latte", price: 130 },
      { name: "Cappuccino", price: 110 },
      { name: "Espresso", price: 90 },
      { name: "Mocha", price: 140 },
      { name: "Chocolate Shake", price: 150 },
      { name: "Strawberry Shake", price: 140 },
      { name: "Vanilla Shake", price: 130 },
      { name: "Green Tea", price: 80 },
      { name: "Lemon Iced Tea", price: 100 }
    ],
    desserts: [
      { name: "Chocolate Brownie", price: 120 },
      { name: "Ice Cream Sundae", price: 150 },
      { name: "Chocolate Cake", price: 140 },
      { name: "Cheesecake", price: 160 },
      { name: "Waffles", price: 180 },
      { name: "Pancakes", price: 160 },
      { name: "Choco Lava Cake", price: 130 },
      { name: "Cupcakes", price: 90 }
    ]
  };

  const filteredItems = menu[tab].filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section id="menu" className="menu">
      <h2>Our Menu</h2>

      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="menu-search"
      />

      <div className="menu-tabs">
        <button onClick={() => setTab("food")}>Food</button>
        <button onClick={() => setTab("drinks")}>Drinks</button>
        <button onClick={() => setTab("desserts")}>Desserts</button>
      </div>

      <div className="menu-items">
        {filteredItems.length === 0 ? (
          <p>No items found</p>
        ) : (
          filteredItems.map((item, i) => (
            <div key={i} className="menu-item">
              <span>{item.name}</span>
              <span>₹{item.price}</span>

              <button onClick={() => addToCart(item)}>
                Add
              </button>
            </div>
          ))
        )}
      </div>

      <a href="#cart" className="menu-cart-btn">
        Go to Order
      </a>
    </section>
  );
}

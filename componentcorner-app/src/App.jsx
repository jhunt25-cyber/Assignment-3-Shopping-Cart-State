import './App.css';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';
import CartItem from "./components/CartItem";
import { useState } from "react";

function App() {
  const products = [
      {
        id: 1,
        name: "Wireless Headphones",
        price: 99.99,
        image: "https://placehold.co/600x400",
        description: "Premium noise-cancelling headphones with 30-hour battery life"
      },
      {
        id: 2,
        name: "Smart Watch",
        price: 249.99,
        image: "https://placehold.co/600x400",
        description: "Fitness tracker with heart rate monitor and GPS"
      },
      {
        id: 3,
        name: "Bluetooth Speaker",
        price: 79.99,
        image: "https://placehold.co/600x400",
        description: "Portable waterproof speaker with 360-degree sound"
      },
      {
        id: 4,
        name: "Laptop Stand",
        price: 49.99,
        image: "https://placehold.co/600x400",
        description: "Ergonomic aluminum stand for laptops and tablets"
      },
      {
        id: 5,
        name: "Webcam",
        price: 129.99,
        image: "https://placehold.co/600x400",
        description: "4K webcam with auto-focus and noise reduction"
      },
      {
        id: 6,
        name: "Mechanical Keyboard",
        price: 159.99,
        image: "https://placehold.co/600x400",
        description: "RGB backlit keyboard with custom switches"
      }
    ];
  
  const [cart, setCart] = useState([]); //cart: Stores the products currently in the shopping cart. setCart: Updates the shopping cart.
  
  const addToCart = (product) => {
  setCart((currentCart) => {
    // Check if the product is already in the cart
    const alreadyExists = currentCart.some(
      (item) => item.id === product.id
    );

    // Don't add the same product twice
    if (alreadyExists) {
      return currentCart;
    }

    // Add the new product
    const updatedCart = [...currentCart, product];

    console.log("Cart updated:", updatedCart);

    return updatedCart;
  });
  };
  const removeFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter(
        (product) => product.id !== productId
      )
    );
  };
  const cartTotal = cart.reduce(
    (total, product) => total + product.price,
    0
  );
  return (
    <div className="app">

      <Header cartCount={cart.length} storeName="WinterGlow"></Header>

      <Hero
          title="Welcome to WinterGlow!"
          subtitile="Discover amazing products."
          calltoaction="Shop now"
      />

      <section id="products">
        <h1>Our Products</h1>
        <div className="product-container">
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="shopping-cart">
        <h2>Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty. Start shopping!</p>
        ) : (
          <>
            {cart.map((product) => (
              <CartItem
                key={product.id}
                product={product}
                onRemove={removeFromCart}
              />
            ))}

            <h3>
              Total: ${cartTotal.toFixed(2)}
            </h3>
          </>
        )}
      </section>

      <Footer
            storeName="WinterGlow"
            email="jhunt25@adrian.edu"
            phone="(734)309-9712"
      />

    </div>

  );
}

export default App;

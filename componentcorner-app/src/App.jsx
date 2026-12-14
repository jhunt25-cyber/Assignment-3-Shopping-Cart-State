import './App.css';
import ProductCard from './components/ProductCard';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app">

      <Header storeName="WinterGlow"></Header>

      <Hero
          title="Welcome to WinterGlow!"
          subtitile="Discover amazing products."
          calltoaction="Shop now"
      />

      <section id="products">

        <h1>Our Products</h1>

        <div className="product-container">

          <ProductCard
            name="Necklace1"
            price="79.99"
            image="https://placehold.co/600x400?text=Necklace1"
            description="Necklace1"
          />

          <ProductCard
            name="Necklace2"
            price="129.99"
            image="https://placehold.co/600x400?text=Necklace2"
            description="Necklace2"
          />

          <ProductCard
            name="Necklace3"
            price="49.99"
            image="https://placehold.co/600x400?text=Necklace3"
            description="Necklace3"
          />

        </div>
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

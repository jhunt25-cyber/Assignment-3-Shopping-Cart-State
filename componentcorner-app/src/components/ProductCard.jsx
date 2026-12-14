import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.name}
      />

      <h2>{product.name}</h2>
      <h2>{product.id}</h2>

      <p>{product.description}</p>

      <h3>${product.price.toFixed(2)}</h3>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
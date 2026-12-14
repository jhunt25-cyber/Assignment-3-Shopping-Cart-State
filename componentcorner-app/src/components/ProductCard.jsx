import './ProductCard.css';

function ProductCard({ name, price, image, description }) {
  return (
    <div className="product-card">
      <img src={image} alt={name} />

      <div className="product-info">
        <h2>{name}</h2>
        <p>{description}</p>
        <h3>${price}</h3>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductCard;

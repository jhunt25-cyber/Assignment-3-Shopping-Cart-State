function CartItem({ product, onRemove }) {
  return (
    <div className="cart-item">

      <img
        src={product.image}
        alt={product.name}
      />

      <div className="cart-item-info">
        <h3>{product.name}</h3>

        <p>${product.price.toFixed(2)}</p>
      </div>

      <button onClick={() => onRemove(product.id)}>
        Remove
      </button>

    </div>
  );
}

export default CartItem;
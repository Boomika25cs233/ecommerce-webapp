function ProductCard(props) {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "15px",
        width: "220px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <h3>{props.product.name}</h3>

      <p>Price: ₹{props.product.price}</p>

      <button onClick={() => props.addToCart(props.product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
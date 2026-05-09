function Navbar(props) {
  return (
    <div
      style={{
        backgroundColor: "black",
        color: "white",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <h2>E-Commerce Store</h2>

      <h3>Cart: {props.cartCount}</h3>
    </div>
  );
}

export default Navbar;
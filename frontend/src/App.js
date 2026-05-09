
import Register from "./components/Register";
import Login from "./components/Login";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [userRole, setUserRole] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const response = await axios.get(
      "http://localhost:5000/products"
    );

    setProducts(response.data);
  };

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (indexToRemove) => {
    const updatedCart = cart.filter(
      (_, index) => index !== indexToRemove
    );

    setCart(updatedCart);
  };

  const totalPrice = cart.reduce((total, item) => {
    return total + item.price;
  }, 0);

  return (
    <div style={{ padding: "20px" }}>
      <Navbar cartCount={cart.length} />
      
<Login setUserRole={setUserRole} />
<Register/>
{userRole === "admin" && (
  <div
    style={{
      backgroundColor: "lightgreen",
      padding: "15px",
      marginBottom: "20px",
    }}
  >
    <h2>Admin Dashboard</h2>

    <p>Welcome Admin</p>
  </div>
)}
      <h2>Products</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>

      <hr />

      <h2>Cart Items: {cart.length}</h2>

      {cart.map((item, index) => (
        <div key={index}>
          <p>
            {item.name} - ₹{item.price}
          </p>

          <button onClick={() => removeFromCart(index)}>
            Remove
          </button>
        </div>
      ))}

      <h2>Total: ₹{totalPrice}</h2>

      <button
        disabled={cart.length === 0}
        onClick={() =>
          alert("Checkout successful!")
        }
      >
        Checkout
      </button>
    </div>
  );
}

export default App;
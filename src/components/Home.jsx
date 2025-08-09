import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext"; // لأنه في نفس فولدر components

const Home = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Product 1", price: 10, image: "https://via.placeholder.com/150", description: "Great product" },
    { id: 2, name: "Product 2", price: 15, image: "https://via.placeholder.com/150", description: "Another great product" },
    { id: 3, name: "Product 3", price: 20, image: "https://via.placeholder.com/150", description: "Yet another great product" },
    { id: 4, name: "Product 1", price: 10, image: "https://via.placeholder.com/150", description: "Great product" },
    { id: 5, name: "Product 2", price: 15, image: "https://via.placeholder.com/150", description: "Another great product" },
    { id: 6, name: "Product 3", price: 20, image: "https://via.placeholder.com/150", description: "Yet another great product" },
    { id: 7, name: "Product 1", price: 10, image: "https://via.placeholder.com/150", description: "Great product" },
    { id: 8, name: "Product 2", price: 15, image: "https://via.placeholder.com/150", description: "Another great product" },
    { id: 9, name: "Product 3", price: 20, image: "https://via.placeholder.com/150", description: "Yet another great product" },
    { id: 10, name: "Product 1", price: 10, image: "https://via.placeholder.com/150", description: "Great product" },
    { id: 11, name: "Product 2", price: 15, image: "https://via.placeholder.com/150", description: "Another great product" },
    { id: 12, name: "Product 3", price: 20, image: "https://via.placeholder.com/150", description: "Yet another great product" },
];

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate("/Addtocard");
  };

  return (
  <div
    className="products-container"
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)", // 3 أعمدة
      gap: "20px",
      padding: "20px",
    }}
  >
    {products.map((product, index) => (
      <div
        key={index}
        className="product-card"
        style={{
          border: "1px solid #ccc",
          padding: "15px",
          borderRadius: "10px",
          textAlign: "center",
          background: "#fff",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
          transition: "transform 0.2s ease-in-out",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "100%", borderRadius: "8px" }}
        />
        <h3 style={{ margin: "10px 0" }}>{product.name}</h3>
        <p style={{ color: "#666" }}>{product.description}</p>
        <p style={{ fontWeight: "bold", fontSize: "18px" }}>
          ${product.price}
        </p>
        <button
          style={{
            padding: "10px 15px",
            border: "none",
            background: "#007bff",
            color: "#fff",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => handleAddToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    ))}
  </div>
);
};

export default Home;








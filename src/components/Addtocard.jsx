import { useCart } from "./CartContext"; // مش "./Context"

const Addtocard = () => {
  const { cart, removeFromCart } = useCart();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty 🛒</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
          {cart.map((item, index) => (
            <div key={index} style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px", textAlign: "center", width: "200px" }}>
              <img src={item.image} alt={item.name} style={{ width: "100%", borderRadius: "8px" }} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>${item.price}</p>
              <button>buy this product</button>
              <button onClick={() => removeFromCart(item.id)}>delete from card</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Addtocard;



import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext"; // لأنه في نفس فولدر components

const Home = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const products = [
    { id: 1, name: "Product 1", price: 10, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Great product" },
    { id: 2, name: "Product 2", price: 15, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Another great product" },
    { id: 3, name: "Product 3", price: 20, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Yet another great product" },
    { id: 4, name: "Product 4", price: 10, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Great product" },
    { id: 5, name: "Product 5", price: 15, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Another great product" },
    { id: 6, name: "Product 6", price: 20, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Yet another great product" },
    { id: 7, name: "Product 7", price: 10, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Great product" },
    { id: 8, name: "Product 8", price: 15, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Another great product" },
    { id: 9, name: "Product 9", price: 20, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Yet another great product" },
    { id: 10, name: "Product 10", price: 10, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Great product" },
    { id: 11, name: "Product 11", price: 15, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Another great product" },
    { id: 12, name: "Product 12", price: 20, image: "https://vid.alarabiya.net/images/2023/03/07/90de7123-1229-4807-aca8-7697e845d0db/90de7123-1229-4807-aca8-7697e845d0db_16x9_1200x676.jpg", description: "Yet another great product" },
];

  const handleAddToCart = (product) => {
    addToCart(product);
    navigate("/Addtocard");
  };

//   return (
//   <div>
//     {products.map((product) => (
//       <div key={product.id}>
//         <img src={product.image} alt={product.name} />
//         <h3>{product.name}</h3>
//         <p>{product.description}</p>
//         <p>${product.price}</p>
//         <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
//         <hr />
//       </div>
//     ))}
//   </div>
// );
return (
  <div className="home">
    <h2 className="home__title">Products</h2>

    <div className="products">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <img className="card__img" src={product.image} alt={product.name} />
          <div className="card__body">
            <h3 className="card__name">{product.name}</h3>
            <p className="card__desc">{product.description}</p>
            <p className="card__price">${product.price}</p>
            <button className="card__btn" onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
          <hr />
        </div>
      ))}
    </div>
  </div>
);
}
export default Home;








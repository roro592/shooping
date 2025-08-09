// src/App.jsx
import { CartProvider } from './components/CartContext';
import Header from './components/header';
import './App.css';

const App = () => {
  return (
    <CartProvider>
      <Header />
    </CartProvider>
  );
};

export default App;



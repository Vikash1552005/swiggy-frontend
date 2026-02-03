import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { WishlistProvider } from './context/WishlistContext.jsx';
// main.jsx / index.js
import { CartProvider } from './context/CartContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { OrdersProvider } from './context/OrdersContext.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider >
      <OrdersProvider >
        <CartProvider >
          <WishlistProvider>
            <App />
          </WishlistProvider>
        </CartProvider>
      </OrdersProvider >
    </AuthProvider>
  </StrictMode>,
)

// context/OrdersContext.jsx
import { createContext, useContext, useState } from "react";

const OrdersContext = createContext();

export const OrdersProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);

  const clearOrders = () => setOrders([]);

  return (
    <OrdersContext.Provider value={{ orders, setOrders, clearOrders }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);

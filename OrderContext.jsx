import React, { createContext, useState, useEffect } from "react";

export const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  // 🔹 Load orders from localStorage on first load
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // 🔹 Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  const addOrder = (productName, quantity, supplier) => {
    setOrders([
      ...orders,
      {
        id: orders.length + 1,
        productName,
        quantity: Number(quantity),
        supplier,
        status:"pending",
        date: new Date().toLocaleDateString(),
      },
    ]);
};
  const updateQuantity = (id, type) => {
    setOrders(
      orders.map((order) =>
        order.id === Number(id)
          ? {
              ...order,
              quantity:
                type === "inc"
                  ? order.quantity + 1
                  : Math.max(order.quantity - 1, 0),
            }
          : order
      )
    );
  };
     const updateStatus = (id, newStatus) => {
  setOrders(
    orders.map(order =>
      order.id === Number(id)
        ? { ...order, status: newStatus }
        : order
    )
  );
};
const deleteOrder = (id) => {
  setOrders(orders.filter(order => order.id !== Number(id)));
};


  return (
    <OrderContext.Provider
      value={{ orders, addOrder, updateQuantity, updateStatus, deleteOrder }}
    >

      {children}
    </OrderContext.Provider>
  );
};

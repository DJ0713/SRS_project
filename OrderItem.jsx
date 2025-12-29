import React from "react";
import { Link } from "react-router-dom";

const OrderItem = ({ order }) => {
  return (
    <div className="order-item">
      <h3>{order.productName}</h3>
      <p>Quantity: {order.quantity}</p>
      <p>Status: {order.status || "Pending"}</p>

      <Link to={`/order/${order.id}`}>
        View Details
      </Link>
    </div>
  );
};

export default OrderItem;

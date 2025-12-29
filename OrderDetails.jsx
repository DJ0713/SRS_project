import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useContext(OrderContext);

  const order = orders.find(
    (order) => order.id === Number(id)
  );

  if (!order) {
    return <h2>Order not found!</h2>;
  }

  return (
    <div className="app-container">
    <div className="form-card">
      <div className="content-box">
        <button
  className="btn-secondary"
  onClick={() => navigate("/orders")}
  style={{ marginBottom: "15px" }}
>
  ← Back to Manage Orders
</button>

  <h2>{order.productName}</h2>
  <p>Quantity: {order.quantity}</p>
  <p>Supplier: {order.supplier}</p>
  <p>Date: {order.date}</p>
  <p>
    Status:
    <span className={`status ${order.status.toLowerCase()}`}>
      {" "}{order.status}
    </span>
  </p>
 <button
    className="btn-primary"
    onClick={() => navigate(`/order/${order.id}/status`)}
    style={{ marginTop: "15px" }}
  >
    Update Order Status
  </button>
    </div>
  </div>
  </div>
  );
};

export default OrderDetails;

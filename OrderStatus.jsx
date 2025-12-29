import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

const OrderStatus = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders, updateQuantity, updateStatus } = useContext(OrderContext);

  const order = orders.find(
    (order) => order.id === Number(id)
  );

  if (!order) {
    return <h2>Order not found!</h2>;
  }

return (
  <div className="container">
    <div className="center-wrapper">
      <div className="content-box">

        <h2>{order.productName}</h2>

        <p>
          <strong>Current Quantity:</strong> {order.quantity}
        </p>

        <p>
          <strong>Status:</strong>
          <span className={`status ${order.status.toLowerCase()}`}>
            {" "}{order.status}
          </span>
        </p>

        {/* Quantity Controls */}
        <div className="action-group">
          <button onClick={() => updateQuantity(id, "inc")}>＋</button>
          <button onClick={() => updateQuantity(id, "dec")}>−</button>
        </div>

        {/* Order Actions */}
        <div className="status-actions">
          <p className="section-title">Order Actions</p>

          <button
            className="btn-success"
            disabled={order.status === "Approved"}
            onClick={() => updateStatus(id, "Approved")}
          >
            ✔ Approve
          </button>

          <button
            className="btn-danger"
            disabled={order.status === "Cancelled"}
            onClick={() => updateStatus(id, "Cancelled")}
          >
            ✖ Cancel
          </button>
        </div>

        {/* ✅ MOVE THIS BUTTON HERE (INSIDE WHITE BOX) */}
        <button
          className="btn-secondary"
          onClick={() => navigate(`/order/${id}`)}
          style={{ marginTop: "15px" }}
        >
          ← Back to Order
        </button>
        <button
  className="btn-secondary"
  onClick={() => navigate("/orders")}
  style={{ marginTop: "10px" }}
>
  ← Back to Manage Orders
</button>


      </div>
    </div>
  </div>
);


};

export default OrderStatus;

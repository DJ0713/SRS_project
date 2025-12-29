import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

const Home = () => {
  const { orders } = useContext(OrderContext);

  const normalize = (status) =>
  typeof status === "string" ? status.trim().toLowerCase() : "";

  // Dashboard metrics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => normalize(o.status)=== "pending").length;
  const approvedOrders = orders.filter(o => normalize(o.status) === "approved").length;
  const cancelledOrders = orders.filter(o => normalize(o.status) === "cancelled").length;
  

  const totalQuantity = orders.reduce(
    (sum, order) => sum + order.quantity,
    0
  );

  return (
    <div className="container">
      {/* Page Heading */}
      <div className="card">
        <h1>B2B Wholesale Order Dashboard</h1>
        <p>Monitor and manage your wholesale operations efficiently</p>
      </div>

      {/* Dashboard Cards */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>{totalOrders}</h2>
          <p>Total Orders</p>
        </div>

        <div className="dashboard-card pending">
          <h2>{pendingOrders}</h2>
          <p>Pending Orders</p>
        </div>

        <div className="dashboard-card approved">
          <h2>{approvedOrders}</h2>
          <p>Approved Orders</p>
        </div>

        <div className="dashboard-card cancelled">
          <h2>{cancelledOrders}</h2>
          <p>Cancelled Orders</p>
        </div>

        <div className="dashboard-card quantity">
          <h2>{totalQuantity}</h2>
          <p>Total Quantity Ordered</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="card" style={{ marginTop: "20px" }}>
        <Link to="/orders" className="btn-primary">
          Manage Orders
        </Link>
      </div>
    </div>
  );
};

export default Home;

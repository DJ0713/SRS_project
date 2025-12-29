import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";


const OrderList = () => {
  const { orders, deleteOrder } = useContext(OrderContext);
  const [search, setsearch] = useState(""); 
  

  const filteredOrders = orders.filter((order) => 
    order.productName.toLowerCase().includes(search.toLowerCase())||
    order.supplier.toLowerCase().includes(search.toLowerCase())
  );

 return (
  <div className="container">
    <div className="card">
      <h1>Manage Orders</h1>

      <input
        placeholder="Search by product or supplier"
        value={search}
        onChange={(e) => setsearch(e.target.value)}
        style={{ marginBottom: "15px", padding: "8px", width: "100%" }}
      />
      <Link to="/add" className="btn-primary">Add Order</Link>
    </div>

    {filteredOrders.length === 0 ? (
      <div className="card">No orders available</div>
    ) : (
      filteredOrders.map(order => (
        <div className="card" key={order.id}>
          <h3>{order.productName}</h3>
          <p>
            <strong>Supplier:</strong> {order.supplier}</p>
          <p><strong>Quantity:</strong> {order.quantity}</p>
          <p><strong>Data:</strong>{order.date}</p>

         <span className={`status ${order.status.toLowerCase()}`}>
              {order.status}
            </span>
            <br /><br />   

            <Link to={`/order/${order.id}`}> 
            View Details</Link> 
            <button
  className="btn-danger"
  onClick={() => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      deleteOrder(order.id);
    }
  }}
  style={{ marginTop: "10px" }}
>
  Delete Order
</button>


        </div>
      ))
    )}
  </div>
);
};

export default OrderList;

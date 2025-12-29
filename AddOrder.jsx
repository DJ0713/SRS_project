import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { OrderContext } from "../context/OrderContext";

const AddOrder = () => {
  const [supplier, setSupplier] = useState("");
  const { addOrder } = useContext(OrderContext);
  const navigate = useNavigate();

  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  

  const handleSubmit = (e) => {
    e.preventDefault(); // 🔑 prevents page refresh

    if (!productName || !quantity || !supplier) return;

    addOrder(productName, quantity, supplier);
    navigate("/");
  };

  return (
  <div className="container">
    <div className="center-wrapper">
      <div className="content-box">

        <h2>Add Order</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Product Name"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <input
            type="text"
            placeholder="Supplier Name"
            value={supplier}
            onChange={(e) => setSupplier(e.target.value)}
          />

          {/* ✅ Submit INSIDE white container */}
          <button type="submit" className="btn-primary">
            Submit
          </button>
        </form>

      </div>
    </div>
  </div>
);


};

export default AddOrder;

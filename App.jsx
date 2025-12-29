import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import OrderList from "./pages/OrderList";
import AddOrder from "./pages/AddOrder";
import OrderDetails from "./pages/OrderDetails";
import OrderStatus from "./pages/OrderStatus";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateRoute />}>
          <Route path="/orders" element={<OrderList />} />
          <Route path="/add" element={<AddOrder />} />
          <Route path="/order/:id/status" element={<OrderStatus />} />
          <Route path="/order/:id" element={<OrderDetails />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

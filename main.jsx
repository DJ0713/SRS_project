import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { OrderProvider } from "./context/OrderContext";
import { AuthProvider } from "./context/AuthContext";
import "./assets/css/b2b.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
    <OrderProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
    </OrderProvider>
    </AuthProvider>
  </React.StrictMode>
);

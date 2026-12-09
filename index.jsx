import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovedPage from "./src/MovedPage";
import PurchaseOrdersPage from "./src/PurchaseOrdersPage";

// Monirent has moved to Monis. Every public URL (home, items, cart, checkout,
// and old bookmarks) shows the "we've moved" page. /orders stays for internal use.
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/orders' element={<PurchaseOrdersPage />} />
        <Route path='*' element={<MovedPage />} />
      </Routes>
    </BrowserRouter>
  );
}
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

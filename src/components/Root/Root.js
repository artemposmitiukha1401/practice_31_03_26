import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./Root.css";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import ProductList from "../ProductList/ProductList";
export default function Root() {
  return (
    <div className="Root">
      <Header></Header>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Root />} />
        <Route path="/products" element={<ProductList />} />
      </Routes>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
}

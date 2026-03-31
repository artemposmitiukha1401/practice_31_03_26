import "./ProductList.css";
import React, { useState } from "react";
import productData from "../../data/products.json";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductList() {
  const [products, setProducts] = useState(productData);
  return (
    <div>
      {products.map((product) => (
        <ProductCard
          name={product.name}
          img={product.img}
          desc={product.desc}
          price={product.price}
        ></ProductCard>
      ))}
      ;
    </div>
  );
}

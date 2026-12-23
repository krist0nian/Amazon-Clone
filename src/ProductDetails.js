import React from "react";
import { useParams } from "react-router-dom";
import { Products } from "./Products";
import ProductPage from "./ProductPage";

function ProductDetails() {
  const { id } = useParams();
  const product = Products.find((item) => item.id === id);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return <ProductPage {...product} />;
}

export default ProductDetails;
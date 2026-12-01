import { useLoaderData } from "react-router-dom";
import type { Product } from "../types/product";
import ProductCard from "../components/ProductCard";

function ProductsPage() {
  const products = useLoaderData() as Product[];
  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductsPage;

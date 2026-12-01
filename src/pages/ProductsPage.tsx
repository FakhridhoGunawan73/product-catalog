import { useLoaderData } from "react-router-dom";
import type { Product } from "../types/product";
import ProductGrid from "../components/ProductGrid";
import ProductFilter from "../components/ProductFilter";

function ProductsPage() {
  const products = useLoaderData() as Product[];
  return (
    <div>
      <ProductFilter />
      <ProductGrid products={products} />
    </div>
  );
}

export default ProductsPage;

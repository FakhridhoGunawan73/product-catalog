import { useLoaderData } from "react-router-dom";
import type { Product } from "../types/product";
import ProductGrid from "../components/ProductGrid";

function ProductsPage() {
  const products = useLoaderData() as Product[];
  return <ProductGrid products={products} />;
}

export default ProductsPage;

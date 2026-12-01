import type { Product } from "../types/product";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(product.price);
  return (
    <article className="border rounded-lg p-4 hover:shadow-md transition">
      <h2 className="text-gray-800 text-lg font-bold">{product.name}</h2>
      <p className="text-gray-600 font-semibold">{formattedPrice}</p>
    </article>
  );
}

export default ProductCard;

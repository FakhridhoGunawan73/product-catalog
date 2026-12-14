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
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">
      <h2 className="text-base font-semibold leading-relaxed text-gray-800">
        {product.name}
      </h2>
      <p className="mt-3 text-lg font-bold text-indigo-600">{formattedPrice}</p>
    </article>
  );
}

export default ProductCard;

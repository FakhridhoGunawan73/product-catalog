import { useLoaderData } from "react-router-dom";
import type { Product } from "../types/product";
import ProductGrid from "../components/ProductGrid";
import ProductFilter from "../components/ProductFilter";
import ProductBreadcrumb from "../components/ProductBreadcrumb";
import { useProductFilters } from "../hooks/useProductFilters";
import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";
import { filterProducts } from "../utils/filterProducts";

function ProductsPage() {
  // Mengambil data produk dari loader.
  const products = useLoaderData() as Product[];

  // Mengambil state dan fungsi pengelolaan filter.
  const {
    categoryId,
    setCategoryId,
    subCategoryId,
    setSubCategoryId,
    brandId,
    setBrandId,
    handleResetFilter,
  } = useProductFilters();

  // Mencari nama berdasarkan ID filter yang dipilih.
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  const selectedSubCategory = subcategories.find(
    (subcategory) => subcategory.id === subCategoryId,
  );

  const selectedBrand = brands.find((brand) => brand.id === brandId);

  // Menyaring produk berdasarkan pilihan filter.
  const filteredProducts = filterProducts(products, {
    categoryId,
    subCategoryId,
    brandId,
  });

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
          Product Catalog
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Explore our collection and find the products you need.
        </p>
      </header>

      {/* Menampilkan breadcrumb sesuai filter yang dipilih. */}
      <ProductBreadcrumb
        categoryName={selectedCategory?.name ?? ""}
        subCategoryName={selectedSubCategory?.name ?? ""}
        brandName={selectedBrand?.name ?? ""}
      />
      <div className="mb-8 flex flex-col gap-4">
        <div className="flex justify-end">
          <button
            type="button"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-200"
            onClick={handleResetFilter}
          >
            Reset Filter
          </button>
        </div>

        <ProductFilter
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          subCategoryId={subCategoryId}
          setSubCategoryId={setSubCategoryId}
          brandId={brandId}
          setBrandId={setBrandId}
        />
      </div>

      <ProductGrid products={filteredProducts} />
    </main>
  );
}

export default ProductsPage;

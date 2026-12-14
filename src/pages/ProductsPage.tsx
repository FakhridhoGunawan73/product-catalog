import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import type { Product } from "../types/product";
import ProductGrid from "../components/ProductGrid";
import ProductFilter from "../components/ProductFilter";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";
import { categories } from "../data/categories";
import ProductBreadcrumb from "../components/ProductBreadcrumb";

function ProductsPage() {
  const products = useLoaderData() as Product[];
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");

  // Fungsi untuk mengembalikan semua filter ke kondisi awal.
  const handleResetFilter = () => {
    setCategoryId("");
    setSubCategoryId("");
    setBrandId("");
  };

  // Mencari nama Category berdasarkan ID yang dipilih.
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  // Mencari nama Sub-Category berdasarkan ID yang dipilih.
  const selectedSubCategory = subcategories.find(
    (subcategory) => subcategory.id === subCategoryId,
  );

  // Mencari nama Brand berdasarkan ID yang dipilih.
  const selectedBrand = brands.find((brand) => brand.id === brandId);

  // Mengambil Brand yang termasuk dalam Sub-Category terpilih.
  const filteredBrands = brands.filter(
    (brand) => brand.subCategoryId === subCategoryId,
  );

  // Mengambil ID Brand dari hasil filter.
  const filteredBrandIds = filteredBrands.map((brand) => brand.id);

  const filteredProducts = products.filter((product) => {
    if (brandId) {
      return product.brandId === brandId;
    }
    if (subCategoryId) {
      return filteredBrandIds.includes(product.brandId);
    }
    if (categoryId) {
      const filteredSubCategoryIds = subcategories
        .filter((subcategory) => subcategory.categoryId === categoryId)
        .map((subcategory) => subcategory.id);

      const categoryBrandIds = brands
        .filter((brand) => filteredSubCategoryIds.includes(brand.subCategoryId))
        .map((brand) => brand.id);

      return categoryBrandIds.includes(product.brandId);
    }
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Menampilkan breadcrumb berdasarkan filter yang dipilih. */}
      <ProductBreadcrumb
        categoryName={selectedCategory?.name ?? ""}
        subCategoryName={selectedSubCategory?.name ?? ""}
        brandName={selectedBrand?.name ?? ""}
      />

      {/* Mengatur posisi filter dan tombol reset. */}
      <div className="flex flex-col gap-4 mt-6">
        {/* Menampilkan tombol reset di sebelah kanan. */}
        <div className="flex justify-end">
          <button
            type="button"
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
            onClick={handleResetFilter}
          >
            Reset Filter
          </button>
        </div>

        {/* Mengirimkan nilai state dan fungsi setter ke ProductFilter. */}
        <ProductFilter
          categoryId={categoryId}
          setCategoryId={setCategoryId}
          subCategoryId={subCategoryId}
          setSubCategoryId={setSubCategoryId}
          brandId={brandId}
          setBrandId={setBrandId}
        />
      </div>

      {/* Menampilkan produk berdasarkan hasil filter. */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

export default ProductsPage;

import { useEffect, useState } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";

import type { Product } from "../types/product";

import ProductGrid from "../components/ProductGrid";
import ProductFilter from "../components/ProductFilter";
import ProductBreadcrumb from "../components/ProductBreadcrumb";

import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";

function ProductsPage() {
  const products = useLoaderData() as Product[];
  const [searchParams, setSearchParams] = useSearchParams();

  // Membaca dan memvalidasi parameter URL agar pilihan filter sesuai dengan data dan hubungan kategorinya.
  const requestedCategoryId = searchParams.get("category") ?? "";
  const requestedSubCategoryId = searchParams.get("subcategory") ?? "";
  const requestedBrandId = searchParams.get("brand") ?? "";

  const initialCategoryId = categories.some(
    (category) => category.id === requestedCategoryId,
  )
    ? requestedCategoryId
    : "";

  const initialSubCategory = subcategories.find(
    (subcategory) =>
      subcategory.id === requestedSubCategoryId &&
      subcategory.categoryId === initialCategoryId,
  );

  const initialSubCategoryId = initialSubCategory?.id ?? "";

  const initialBrand = brands.find(
    (brand) =>
      brand.id === requestedBrandId &&
      brand.subCategoryId === initialSubCategoryId,
  );

  const initialBrandId = initialBrand?.id ?? "";

  // Menyimpan pilihan filter ke dalam state berdasarkan parameter URL yang valid.
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [subCategoryId, setSubCategoryId] = useState(initialSubCategoryId);
  const [brandId, setBrandId] = useState(initialBrandId);

  // Memperbarui URL setiap kali pilihan filter berubah.
  useEffect(() => {
    const params = new URLSearchParams();

    if (categoryId) params.set("category", categoryId);
    if (subCategoryId) params.set("subcategory", subCategoryId);
    if (brandId) params.set("brand", brandId);

    setSearchParams(params, { replace: true });
  }, [categoryId, subCategoryId, brandId, setSearchParams]);

  // Mengembalikan seluruh filter ke kondisi awal.
  const handleResetFilter = () => {
    setCategoryId("");
    setSubCategoryId("");
    setBrandId("");
  };

  // Mencari nama Category, Sub-Category, dan Brand untuk ditampilkan pada breadcrumb.
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  );

  const selectedSubCategory = subcategories.find(
    (subcategory) => subcategory.id === subCategoryId,
  );

  const selectedBrand = brands.find((brand) => brand.id === brandId);

  // Menyaring produk berdasarkan prioritas Brand, Sub-Category, lalu Category.
  const filteredBrands = brands.filter(
    (brand) => brand.subCategoryId === subCategoryId,
  );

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
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Menampilkan judul dan deskripsi halaman katalog. */}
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

      {/* Menyediakan tombol reset dan filter katalog. */}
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

      {/* Menampilkan daftar produk sesuai hasil filter. */}
      <ProductGrid products={filteredProducts} />
    </main>
  );
}

export default ProductsPage;

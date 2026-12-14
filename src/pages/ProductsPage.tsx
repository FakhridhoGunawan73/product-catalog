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
    <div>
      {/* Menampilkan breadcrumb berdasarkan filter yang dipilih. */}
      <ProductBreadcrumb
        categoryName={selectedCategory?.name ?? ""}
        subCategoryName={selectedSubCategory?.name ?? ""}
        brandName={selectedBrand?.name ?? ""}
      />
      {/* Mengirimkan nilai state dan fungsi setter dari parent ke child. */}
      <ProductFilter
        categoryId={categoryId}
        setCategoryId={setCategoryId}
        subCategoryId={subCategoryId}
        setSubCategoryId={setSubCategoryId}
        brandId={brandId}
        setBrandId={setBrandId}
      />
      {/* Menampilkan produk berdasarkan hasil filter. */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
}

export default ProductsPage;

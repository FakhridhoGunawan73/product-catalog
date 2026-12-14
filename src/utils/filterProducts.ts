import type { Product } from "../types/product";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";

// Menentukan filter yang digunakan untuk menyaring produk.
type ProductFilters = {
  categoryId: string;
  subCategoryId: string;
  brandId: string;
};

// Menyaring produk berdasarkan Category, Sub-Category, dan Brand.
export function filterProducts(products: Product[], filters: ProductFilters) {
  const { categoryId, subCategoryId, brandId } = filters;

  return products.filter((product) => {
    // Jika Brand dipilih, tampilkan produk dari Brand tersebut.
    if (brandId) {
      return product.brandId === brandId;
    }

    // Jika Sub-Category dipilih, tampilkan produk dari Brand di dalamnya.
    if (subCategoryId) {
      const subCategoryBrandIds = brands
        .filter((brand) => brand.subCategoryId === subCategoryId)
        .map((brand) => brand.id);

      return subCategoryBrandIds.includes(product.brandId);
    }

    // Jika hanya Category dipilih, tampilkan produk dari seluruh Sub-Category di dalamnya.
    if (categoryId) {
      const categorySubCategoryIds = subcategories
        .filter((subcategory) => subcategory.categoryId === categoryId)
        .map((subcategory) => subcategory.id);

      const categoryBrandIds = brands
        .filter((brand) => categorySubCategoryIds.includes(brand.subCategoryId))
        .map((brand) => brand.id);

      return categoryBrandIds.includes(product.brandId);
    }

    // Jika tidak ada filter, tampilkan semua produk.
    return true;
  });
}

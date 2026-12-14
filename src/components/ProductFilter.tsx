import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";

// Menentukan data dan fungsi yang wajib diterima oleh ProductFilter.
type ProductFilterProps = {
  categoryId: string;
  setCategoryId: (value: string) => void;

  subCategoryId: string;
  setSubCategoryId: (value: string) => void;

  brandId: string;
  setBrandId: (value: string) => void;
};

function ProductFilter({
  categoryId,
  setCategoryId,
  subCategoryId,
  setSubCategoryId,
  brandId,
  setBrandId,
}: ProductFilterProps) {
  // Mengambil Sub-Category yang memiliki categoryId sesuai pilihan pengguna.
  const filteredSubCategories = subcategories.filter(
    (subcategory) => subcategory.categoryId === categoryId,
  );

  // Mengambil Brand yang memiliki subCategoryId sesuai pilihan pengguna.
  const filteredBrands = brands.filter(
    (brand) => brand.subCategoryId === subCategoryId,
  );
  return (
    <div>
      <label htmlFor="category">Category</label>

      <select
        id="category"
        name="category"
        value={categoryId}
        onChange={(event) => {
          // Ketika Category berubah, pilihan Sub-Category dan Brand direset.
          setCategoryId(event.target.value);
          setSubCategoryId("");
          setBrandId("");
        }}
      >
        <option value="">Select Category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
      <label htmlFor="subcategory">Sub-Category</label>

      <select
        id="subcategory"
        name="subcategory"
        value={subCategoryId}
        onChange={(event) => {
          setSubCategoryId(event.target.value);
          setBrandId("");
        }}
        disabled={!categoryId}
      >
        <option value="">Select Sub-Category</option>
        {filteredSubCategories.map((subcategory) => (
          <option key={subcategory.id} value={subcategory.id}>
            {subcategory.name}
          </option>
        ))}
      </select>
      <label htmlFor="brand">Brand</label>
      <select
        id="brand"
        name="brand"
        value={brandId}
        onChange={(event) => setBrandId(event.target.value)}
        disabled={!subCategoryId}
      >
        <option value="">Select Brand</option>
        {filteredBrands.map((brand) => (
          <option key={brand.id} value={brand.id}>
            {brand.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ProductFilter;

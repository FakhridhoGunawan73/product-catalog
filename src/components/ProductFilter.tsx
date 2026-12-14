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
    <div className="grid grid-cols-1 gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-3">
      {/* Dropdown Category. */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="category"
          className="text-sm font-semibold text-gray-700"
        >
          Category
        </label>

        <select
          id="category"
          name="category"
          value={categoryId}
          onChange={(event) => {
            // Ketika Category berubah, pilihan anak direset.
            setCategoryId(event.target.value);
            setSubCategoryId("");
            setBrandId("");
          }}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Dropdown Sub-Category. */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="subcategory"
          className="text-sm font-semibold text-gray-700"
        >
          Sub-Category
        </label>

        <select
          id="subcategory"
          name="subcategory"
          value={subCategoryId}
          onChange={(event) => {
            // Ketika Sub-Category berubah, pilihan Brand direset.
            setSubCategoryId(event.target.value);
            setBrandId("");
          }}
          disabled={!categoryId}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        >
          <option value="">Select Sub-Category</option>
          {filteredSubCategories.map((subcategory) => (
            <option key={subcategory.id} value={subcategory.id}>
              {subcategory.name}
            </option>
          ))}
        </select>
      </div>

      {/* Dropdown Brand. */}
      <div className="flex flex-col gap-2">
        <label htmlFor="brand" className="text-sm font-semibold text-gray-700">
          Brand
        </label>

        <select
          id="brand"
          name="brand"
          value={brandId}
          onChange={(event) => setBrandId(event.target.value)}
          disabled={!subCategoryId}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
        >
          <option value="">Select Brand</option>
          {filteredBrands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default ProductFilter;

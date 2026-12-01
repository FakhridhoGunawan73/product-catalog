import { useState } from "react";
import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";

function ProductFilter() {
  const [categoryId, setCategoryId] = useState("");
  const [subCategoryId, setSubCategoryId] = useState("");

  const filteredSubCategories = subcategories.filter(
    (subcategory) => subcategory.categoryId === categoryId,
  );
  return (
    <div>
      <label htmlFor="category">Category</label>

      <select
        id="category"
        name="category"
        value={categoryId}
        onChange={(event) => {
          setCategoryId(event.target.value);
          setSubCategoryId("");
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
        onChange={(event) => setSubCategoryId(event.target.value)}
        disabled={!categoryId}
      >
        <option value="">Select Sub-Category</option>
        {filteredSubCategories.map((subcategory) => (
          <option key={subcategory.id} value={subcategory.id}>
            {subcategory.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ProductFilter;

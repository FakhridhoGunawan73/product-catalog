import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories } from "../data/categories";
import { subcategories } from "../data/subcategories";
import { brands } from "../data/brands";

// Mengelola pilihan filter produk dan sinkronisasinya dengan URL.
export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Membaca pilihan filter yang tersimpan di URL.
  const requestedCategoryId = searchParams.get("category") ?? "";
  const requestedSubCategoryId = searchParams.get("subcategory") ?? "";
  const requestedBrandId = searchParams.get("brand") ?? "";

  // Memastikan Category yang diminta tersedia di dalam data.
  const initialCategoryId = categories.some(
    (category) => category.id === requestedCategoryId,
  )
    ? requestedCategoryId
    : "";

  // Memastikan Sub-Category tersedia dan sesuai dengan Category yang dipilih.
  const initialSubCategory = subcategories.find(
    (subcategory) =>
      subcategory.id === requestedSubCategoryId &&
      subcategory.categoryId === initialCategoryId,
  );

  const initialSubCategoryId = initialSubCategory?.id ?? "";

  // Memastikan Brand tersedia dan sesuai dengan Sub-Category yang dipilih.
  const initialBrand = brands.find(
    (brand) =>
      brand.id === requestedBrandId &&
      brand.subCategoryId === initialSubCategoryId,
  );

  const initialBrandId = initialBrand?.id ?? "";

  // Menginisialisasi state berdasarkan hasil validasi parameter URL.
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [subCategoryId, setSubCategoryId] = useState(initialSubCategoryId);
  const [brandId, setBrandId] = useState(initialBrandId);

  // Memperbarui URL setiap kali pilihan filter berubah.
  useEffect(() => {
    const params = new URLSearchParams();

    if (categoryId) {
      params.set("category", categoryId);
    }

    if (subCategoryId) {
      params.set("subcategory", subCategoryId);
    }

    if (brandId) {
      params.set("brand", brandId);
    }

    // Memperbarui URL tanpa menambahkan riwayat navigasi baru.
    setSearchParams(params, { replace: true });
  }, [categoryId, subCategoryId, brandId, setSearchParams]);

  // Mengembalikan semua pilihan filter ke kondisi awal.
  const handleResetFilter = () => {
    setCategoryId("");
    setSubCategoryId("");
    setBrandId("");
  };

  // Menyediakan state dan fungsi agar dapat digunakan oleh komponen lain.
  return {
    categoryId,
    setCategoryId,
    subCategoryId,
    setSubCategoryId,
    brandId,
    setBrandId,
    handleResetFilter,
  };
}

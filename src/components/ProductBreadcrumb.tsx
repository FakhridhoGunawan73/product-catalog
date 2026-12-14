// Menentukan data yang wajib diterima oleh ProductBreadcrumb.
type ProductBreadcrumbProps = {
  categoryName: string;
  subCategoryName: string;
  brandName: string;
};

// Menerima data nama Category, Sub-Category, dan Brand.
function ProductBreadcrumb({
  categoryName,
  subCategoryName,
  brandName,
}: ProductBreadcrumbProps) {
  return (
    // Membuat breadcrumb yang dapat bergeser pada layar sempit.
    <nav
      className="product-breadcrumb mb-6 overflow-x-auto"
      aria-label="breadcrumb"
    >
      <ol className="inline-flex min-w-max items-center gap-2 text-sm">
        {/* Home selalu ditampilkan. */}
        <li className="inline-flex items-center">
          <span className="inline-flex items-center gap-1.5 font-medium text-gray-500">
            {/* Ikon Home. */}
            <svg
              className="h-4 w-4"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m4 12 8-8 8 8M6 10.5V19a1 1 0 0 0 1 1h3v-3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3h3a1 1 0 0 0 1-1v-8.5"
              />
            </svg>
            Home
          </span>
        </li>

        {/* Menampilkan Category jika sudah dipilih. */}
        {categoryName && (
          <li className="inline-flex items-center gap-2">
            <span className="text-gray-300">/</span>
            <span
              className={`font-medium ${
                !subCategoryName ? "text-indigo-600" : "text-gray-500"
              }`}
            >
              {categoryName}
            </span>
          </li>
        )}

        {/* Menampilkan Sub-Category jika sudah dipilih. */}
        {subCategoryName && (
          <li className="inline-flex items-center gap-2">
            <span className="text-gray-300">/</span>
            <span
              className={`font-medium ${
                !brandName ? "text-indigo-600" : "text-gray-500"
              }`}
            >
              {subCategoryName}
            </span>
          </li>
        )}

        {/* Menampilkan Brand jika sudah dipilih. */}
        {brandName && (
          <li className="inline-flex items-center gap-2">
            <span className="text-gray-300">/</span>
            <span className="font-semibold text-indigo-600">{brandName}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}

export default ProductBreadcrumb;

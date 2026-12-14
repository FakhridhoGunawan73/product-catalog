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
    <nav className="product-breadcrumb" aria-label="breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2 ">
        {/* Home selalu ditampilkan. */}
        <li className="inline-flex items-center">
          <span className="inline-flex items-center text-sm font-medium text-body">
            {/* Ikon Home. */}
            <svg
              className="w-4 h-4 me-1.5"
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

        {categoryName && (
          <li className="inline-flex items-center space-x-1.5">
            <svg
              className="w-3.5 h-3.5 text-body"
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
                d="m9 5 7 7-7 7"
              />
            </svg>

            <span className="text-sm font-medium text-body">
              {categoryName}
            </span>
          </li>
        )}

        {subCategoryName && (
          <li className="inline-flex items-center space-x-1.5">
            <svg
              className="w-3.5 h-3.5 text-body"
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
                d="m9 5 7 7-7 7"
              />
            </svg>

            <span className="text-sm font-medium text-body">
              {subCategoryName}
            </span>
          </li>
        )}

        {brandName && (
          <li className="inline-flex items-center space-x-1.5">
            <svg
              className="w-3.5 h-3.5 text-body"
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
                d="m9 5 7 7-7 7"
              />
            </svg>

            <span className="text-sm font-medium text-body">{brandName}</span>
          </li>
        )}
      </ol>
    </nav>
  );
}

export default ProductBreadcrumb;

# Product Catalog

A responsive product catalog application built with React, TypeScript, and Tailwind CSS. This application allows users to browse products and filter them through cascading dropdowns based on Category, Sub-Category, and Brand.

## Live Demo

[View Product Catalog](https://fakhridhogunawan73.github.io/product-catalog/)

## Features

- **Product Listing** — Displays available products in a responsive grid layout.
- **Cascading Filters** — Filter products based on Category, Sub-Category, and Brand.
- **Dynamic Dropdowns** — Sub-Category options depend on the selected Category, while Brand options depend on the selected Sub-Category.
- **URL Search Parameters** — Selected filters are synchronized with URL query parameters and preserved when the page is refreshed.
- **Filter Validation** — Validates filter IDs and their relationships when initializing filters from the URL.
- **Reset Filter** — Clears all selected filters and resets the URL.
- **Dynamic Breadcrumb** — Displays the current filter selection.
- **Responsive Design** — Supports desktop, tablet, and mobile screens.

## Tech Stack

- **React** — JavaScript library for building user interfaces.
- **TypeScript** — Provides static typing.
- **Vite** — Frontend build tool and development server.
- **React Router DOM** — Handles routing, data loading, and URL search parameters.
- **Tailwind CSS** — Utility-first CSS framework.

## Project Structure

```text
src/
├── components/
│   ├── ProductBreadcrumb.tsx
│   ├── ProductCard.tsx
│   ├── ProductFilter.tsx
│   └── ProductGrid.tsx
├── data/
│   ├── brands.ts
│   ├── categories.ts
│   ├── products.ts
│   └── subcategories.ts
├── hooks/
│   └── useProductFilters.ts
├── loaders/
│   └── productLoader.ts
├── pages/
│   └── ProductsPage.tsx
├── types/
│   ├── brand.ts
│   ├── category.ts
│   ├── product.ts
│   └── subcategory.ts
├── utils/
│   └── filterProducts.ts
├── App.tsx
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/FakhridhoGunawan73/product-catalog.git
```

2. Navigate to the project directory:

```bash
cd product-catalog
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

### Production Build

To create a production build, run:

```bash
npm run build
```

To preview the production build locally, run:

```bash
npm run preview
```

## How It Works

### 1. Data Loading

Product data is stored in local TypeScript data files. React Router DOM uses a loader to provide product data to the ProductsPage component.

### 2. Cascading Filters

The application uses three filter levels:

- **Category:** Displays available categories.
- **Sub-Category:** Displays options based on the selected Category.
- **Brand:** Displays options based on the selected Sub-Category.

When a parent filter changes, its dependent child filters are reset.

### 3. Product Filtering

The `filterProducts` utility function filters products based on the selected Category, Sub-Category, and Brand.

### 4. URL Synchronization

The `useProductFilters` custom hook manages filter states and synchronizes them with URL search parameters.

This allows selected filters to remain available when the page is refreshed.

### 5. Reset Filter

The Reset Filter button clears all selected filter states and removes the corresponding URL search parameters.

## Screenshots

### 1. Default Product Catalog

Displays all available products before any filter is applied.

![alt text](screnshoots/default-catalog.png)

### 2. Category Selection

Users can select a product category from the available options.

![alt text](screnshoots/category-selection.png)

### 3. Sub-Category Selection

Sub-Category options are dynamically displayed based on the selected Category.

![alt text](screnshoots/subcategory-selection.png)

### 4. Brand Selection

Brand options are dynamically displayed based on the selected Sub-Category.

![alt text](screnshoots/brand-selection.png)

### 5. Filtered Product Result

Displays the filtered product after selecting Electronics, Laptop, and Asus.

![alt text](screnshoots/filtered-product-result.png)

## License

This project was created as part of a technical test.

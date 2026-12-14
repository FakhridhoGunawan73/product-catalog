import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { productLoader } from "./loaders/productLoader";
import ProductsPage from "./pages/ProductsPage";

// Mengatur route aplikasi dan menentukan halaman katalog sebagai halaman utama.
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <ProductsPage />,
      loader: productLoader,
    },
  ],
  {
    basename: "/product-catalog/",
  },
);

// Menyediakan konfigurasi router agar halaman dapat diakses melalui URL.
function App() {
  return <RouterProvider router={router} />;
}

export default App;

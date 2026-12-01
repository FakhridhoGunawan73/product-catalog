import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { productLoader } from "./loaders/productLoader";
import ProductsPage from "./pages/ProductsPage";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/products",
      element: <ProductsPage />,
      loader: productLoader,
    },
  ],
  {
    basename: "/product-catalog",
  },
);

function App() {
  return <RouterProvider router={router} />;
}

function HomePage() {
  return <h1>Home Page</h1>;
}

export default App;

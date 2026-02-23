import { createBrowserRouter } from "react-router";
import App from "../App";
import { HomePage } from "../pages/HomePage";
import { FormPage } from "../pages/FormPage";

export const RouterPage = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/form",
        element: <FormPage />,
      },
    ],
  },
]);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App.jsx";
import LayOut from "./LayOut.jsx";
import LoginPage from "./Component/LoginPage.jsx";
import DataSave from "./Component/DataPage/DataSave.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: LayOut,
    children: [
      {
        index: true,
        Component: LoginPage,
      },
      {
        path:'datasavepage',
        Component: DataSave,
      }
     
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />,
    {/* <App/> */}
  </StrictMode>
);

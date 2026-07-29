import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";

import CartProvider from "./Context/CartContext";
import FavoriteProvider from "./Context/FavoriteContext";

import Home from "./Pages/Home";
import Cart from "./Pages/Cart";
import Search from "./Pages/Search";
import Help from "./Pages/Help";
import Restaurant from "./Pages/Restaurant";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Favorite from "./Pages/Favorite";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "search",
        element: <Search />,
      },
      {
        path: "help",
        element: <Help />,
      },
      {
        path: "restaurant/:id",
        element: <Restaurant />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "favorite",
        element: <Favorite />,
      },
      {
        path: "*",
        element: <h1>Page Not Found</h1>,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <FavoriteProvider>
      <CartProvider>
        <RouterProvider router={routes} />
      </CartProvider>
    </FavoriteProvider>
  </React.StrictMode>
);

reportWebVitals();
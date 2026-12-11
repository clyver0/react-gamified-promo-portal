import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ParallaxProvider } from "react-scroll-parallax";
import "swiper/css";
import "swiper/swiper-bundle.css";
import App from "./App.jsx";
import { routeLinks } from "./Routes.jsx";

const mainLinks = routeLinks
  .filter((i) => i.element)
  .map((i) => ({
    path: i.path,
    element: i.element,
  }));

// console.log(mainLinks);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: mainLinks,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ParallaxProvider>
      <RouterProvider router={router} />
    </ParallaxProvider>
  </React.StrictMode>,
);

import React from "react";
import Home from "./pages/Home";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./componets/Layout";
import Popular from "./pages/Popular";
import Upcoming from "./pages/Upcoming";
import FilmDetails from "./pages/FilmDetails";
import { getMovieDetails } from "./services/tmdbApi";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: "/popular", element: <Popular /> },
        { path: "/upcoming", element: <Upcoming /> },
        {
          path: "/details/:idFilm",
          element: <FilmDetails />,
          loader: async ({ params }) => {
            if (!params.idFilm) {
              throw new Error("ID фильма не указан");
            }
            const movieData = await getMovieDetails(params.idFilm);
            return movieData;
          },
        },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
}

import React from "react";
import type { Movie } from "../types/movie.interface";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img
        src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-auto"
      />
      <div className="p-3">
        <h3 className="font-medium text-gray-800 text-sm text-center">
          {movie.title}
        </h3>
      </div>
    </div>
  );
}

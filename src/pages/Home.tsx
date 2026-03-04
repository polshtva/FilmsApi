import React, { useEffect, useState } from "react";
import type { Movie } from "../types/movie.interface";
import { getPopularMovies } from "../services/tmdbApi";
import MovieCard from "../componets/MovieCard";
import { Link } from "react-router-dom";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    async function getData() {
      try {
        const data = await getPopularMovies();
        const filmsData = data.results;
        setMovies(filmsData);
      } catch (e) {
        setError(String(e));
      } finally {
        setLoading(false);
      }
    }

    getData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-xl">Загрузка популярных фильмов...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm px-8 py-6 rounded-2xl shadow-xl">
          <p className="text-red-500 text-xl font-medium">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] py-8 px-4 md:py-12 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Популярные фильмы
          </h1>
          <p className="text-white/80 text-lg md:text-xl">Сейчас в тренде</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
          {movies.map((movie) => (
            <Link key={movie.id} to={`/details/${movie.id}`}>
              <MovieCard movie={movie} />
            </Link>
          ))}
        </div>
        Что было не так:
      </div>
    </div>
  );
}

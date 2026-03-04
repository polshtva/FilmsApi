import React, { useState, useEffect } from "react";
import {
  useLoaderData,
  useNavigation,
  //   useParams,
  Link,
} from "react-router-dom";
import type { Movie, Video } from "../types/movie.interface";
import { getMovieVideos } from "../services/tmdbApi";

export default function FilmDetails() {
  //   const { idFilm } = useParams();
  const movie = useLoaderData() as Movie;
  const navigation = useNavigation();
  const [videos, setVideos] = useState<Video[]>([]);
  const [selectedTrailer, setSelectedTrailer] = useState<string | null>(null);
  const [showTrailer, setShowTrailer] = useState(false);

  // Загружаем видео для фильма
  useEffect(() => {
    async function loadVideos() {
      if (movie?.id) {
        try {
          const videoData = await getMovieVideos(movie.id.toString());
          // Фильтруем только трейлеры с YouTube
          const trailers = videoData.results.filter(
            (video: Video) =>
              video.site === "YouTube" &&
              (video.type === "Trailer" || video.type === "Teaser"),
          );
          setVideos(trailers);
          if (trailers.length > 0) {
            setSelectedTrailer(trailers[0].key);
          }
        } catch (error) {
          console.error("Ошибка загрузки видео:", error);
        }
      }
    }
    loadVideos();
  }, [movie]);

  if (navigation.state === "loading") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-xl">Загрузка информации о фильме...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
        <div className="bg-white/90 backdrop-blur-sm px-8 py-6 rounded-2xl shadow-xl">
          <p className="text-red-500 text-xl font-medium">Фильм не найден</p>
        </div>
      </div>
    );
  }

  const releaseDate = new Date(movie.release_date).toLocaleDateString("ru-RU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const rating = Math.round(movie.vote_average * 10) / 10;
  const ratingPercentage = Math.round(movie.vote_average * 10);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2]">
      {/* Декоративный фон */}
      <div className="absolute inset-0 overflow-hidden">
        {movie.backdrop_path && (
          <div
            className="absolute inset-0 bg-cover bg-center blur-xl scale-110 opacity-20"
            style={{
              backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
            }}
          />
        )}
      </div>

      {/* Кнопка назад */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        <Link
          to="/"
          className="inline-flex items-center text-white/80 hover:text-white transition-colors duration-200 group"
        >
          <svg
            className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Назад к популярным фильмам
        </Link>
      </div>

      {/* Модальное окно с трейлером */}
      {showTrailer && selectedTrailer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90">
          <div className="relative w-full max-w-4xl">
            <button
              onClick={() => setShowTrailer(false)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
            <div className="relative pb-[56.25%] h-0">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-2xl"
                src={`https://www.youtube.com/embed/${selectedTrailer}?autoplay=1`}
                title="Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            {/* Выбор другого трейлера, если их несколько */}
            {videos.length > 1 && (
              <div className="mt-4 flex gap-2 justify-center">
                {videos.map((video) => (
                  <button
                    key={video.id}
                    onClick={() => setSelectedTrailer(video.key)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTrailer === video.key
                        ? "bg-white text-[#667eea]"
                        : "bg-white/20 text-white hover:bg-white/30"
                    }`}
                  >
                    {video.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Основной контент */}
      <div className="relative z-10 container mx-auto px-4 pb-12">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            {/* Постер */}
            <div className="md:w-1/3 lg:w-1/4 relative">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w780${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[400px] bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500">Нет изображения</span>
                </div>
              )}

              {/* Рейтинг на постере */}
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-lg">
                <div className="flex items-center">
                  <svg
                    className="w-5 h-5 text-yellow-400 mr-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-bold text-gray-900">{rating}</span>
                  <span className="text-gray-500 text-sm ml-1">/10</span>
                </div>
              </div>
            </div>

            {/* Информация о фильме */}
            <div className="md:w-2/3 lg:w-3/4 p-6 md:p-8 lg:p-10">
              {/* Заголовок */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3">
                {movie.title}
              </h1>

              {/* Оригинальное название */}
              {movie.original_title && movie.original_title !== movie.title && (
                <p className="text-xl text-gray-500 mb-4 italic">
                  {movie.original_title}
                </p>
              )}

              {/* Мета информация */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                {/* Дата */}
                <div className="flex items-center text-gray-600">
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {releaseDate}
                </div>

                {/* Продолжительность */}
                {movie.runtime && (
                  <div className="flex items-center text-gray-600">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {movie.runtime} мин
                  </div>
                )}
              </div>

              {/* Жанры */}
              {movie.genres && movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-4 py-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white text-sm font-medium rounded-full shadow-md"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              {/* Рейтинг прогресс бар */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 font-medium">
                    Рейтинг зрителей
                  </span>
                  <span className="text-gray-900 font-bold">
                    {ratingPercentage}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-gradient-to-r from-[#667eea] to-[#764ba2] h-2.5 rounded-full"
                    style={{ width: `${ratingPercentage}%` }}
                  />
                </div>
              </div>

              {/* Описание */}
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  О фильме
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {movie.overview || "Описание отсутствует"}
                </p>
              </div>

              {/* Дополнительная информация */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                {movie.status && (
                  <div>
                    <p className="text-sm text-gray-500">Статус</p>
                    <p className="font-medium text-gray-900">{movie.status}</p>
                  </div>
                )}

                {movie.production_countries &&
                  movie.production_countries.length > 0 && (
                    <div>
                      <p className="text-sm text-gray-500">Страна</p>
                      <p className="font-medium text-gray-900">
                        {movie.production_countries
                          .map((c) => c.name)
                          .join(", ")}
                      </p>
                    </div>
                  )}

                {movie.budget > 0 && (
                  <div>
                    <p className="text-sm text-gray-500">Бюджет</p>
                    <p className="font-medium text-gray-900">
                      ${movie.budget.toLocaleString()}
                    </p>
                  </div>
                )}

                {movie.revenue > 0 && (
                  <div>
                    <p className="text-sm text-gray-500">Сборы</p>
                    <p className="font-medium text-gray-900">
                      ${movie.revenue.toLocaleString()}
                    </p>
                  </div>
                )}
              </div>

              {/* Кнопки действий */}
              <div className="flex gap-3 mt-8">
                {videos.length > 0 && (
                  <button
                    onClick={() => setShowTrailer(true)}
                    className="flex-1 bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Смотреть трейлер
                  </button>
                )}
                <button className="flex-1 bg-white text-gray-700 px-6 py-3 rounded-xl font-medium border border-gray-300 hover:bg-gray-50 transition-colors shadow-lg flex items-center justify-center gap-2">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                  Добавить в избранное
                </button>
              </div>

              {/* Индикатор наличия трейлера */}
              {videos.length === 0 && (
                <p className="text-sm text-gray-400 mt-2 text-center">
                  Трейлер недоступен
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

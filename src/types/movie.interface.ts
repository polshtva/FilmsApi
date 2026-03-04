export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  vote_average: number;
  vote_count: number;
  runtime?: number;
  genres?: Array<{ id: number; name: string }>;
  budget?: number;
  revenue?: number;
  status?: string;
  production_countries?: Array<{ name: string }>;
  tagline?: string;
}

// Добавьте этот интерфейс для видео
export interface Video {
  id: string;
  key: string; // Ключ для YouTube
  name: string; // Название видео
  site: string; // YouTube, Vimeo и т.д.
  type: string; // Trailer, Teaser, Clip, Behind the Scenes
  official: boolean;
  published_at: string;
}

export interface VideoResponse {
  id: number;
  results: Video[];
}

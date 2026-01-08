import { useEffect, useState } from "react";
import MovieSlide from "../molecules/MovieSlide";
import { getMovies } from "../../services/moviesApi";

export default function TrendingSection({ onPlay }) {
  const [trendingMovies, setTrendingMovies] = useState([]);

  useEffect(() => {
    getMovies().then((data) => {
      const filtered = data.filter((movie) => movie.isTrending);
      setTrendingMovies(filtered);
    });
  }, []);

  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">Film Trending</h5>

      <MovieSlide movies={trendingMovies} onPlay={onPlay} />
    </section>
  );
}

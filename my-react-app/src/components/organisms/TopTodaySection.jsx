import { useEffect, useState } from "react";
import MovieSlide from "../molecules/MovieSlide";
import { getMovies } from "../../services/moviesApi";

export default function TopTodaySection({ onPlay }) {
  const [topTodayMovies, setTopTodayMovies] = useState([]);

  useEffect(() => {
    getMovies().then((data) => {
      const filtered = data.filter((movie) => movie.isTopToday);
      setTopTodayMovies(filtered);
    });
  }, []);

  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">
        Top Rating Film dan Series Hari ini
      </h5>

      <MovieSlide movies={topTodayMovies} onPlay={onPlay} />
    </section>
  );
}

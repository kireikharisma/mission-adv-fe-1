import React from "react";
import MovieSlide from "../molecules/MovieSlide";
import { movies } from "../../data/movies";

export default function TopTodaySection({ onPlay }) {
  const topTodayMovies = movies.filter((movie) => movie.isTopToday);

  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">
        Top Rating Film dan Series Hari ini
      </h5>

      <MovieSlide movies={topTodayMovies} onPlay={onPlay} />
    </section>
  );
}

import React from "react";
import MovieSlide from "../molecules/MovieSlide";
import { movies } from "../../data/movies";

export default function TrendingSection({ onPlay }) {
  const trendingMovies = movies.filter((movie) => movie.isTrending);
  return (
    <section className="mt-10 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">Film Trending</h5>

      <MovieSlide movies={trendingMovies} onPlay={onPlay} />
    </section>
  );
}

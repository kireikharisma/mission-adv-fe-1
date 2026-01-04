import React from "react";
import MovieSlide from "../molecules/MovieSlide";
import { movies } from "../../data/movies";

export default function NewReleaseSection({ onPlay }) {
  const newReleaseMovies = movies.filter((movie) => movie.isNewRelease);

  return (
    <section className="mt-10 px-4 pb-8">
      <h5 className="text-white text-[20px] font-bold mb-4">Rilis Baru</h5>

      <MovieSlide movies={newReleaseMovies} onPlay={onPlay} />
    </section>
  );
}

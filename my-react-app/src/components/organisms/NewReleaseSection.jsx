import { useEffect, useState } from "react";
import MovieSlide from "../molecules/MovieSlide";
import { getMovies } from "../../services/moviesApi";

export default function NewReleaseSection({ onPlay }) {
  const [newReleaseMovies, setNewReleaseMovies] = useState([]);

  useEffect(() => {
    getMovies().then((data) => {
      const filtered = data.filter((movie) => movie.isNewRelease);
      setNewReleaseMovies(filtered);
    });
  }, []);
  return (
    <section className="mt-10 px-4 pb-8">
      <h5 className="text-white text-[20px] font-bold mb-4">Rilis Baru</h5>

      <MovieSlide movies={newReleaseMovies} onPlay={onPlay} />
    </section>
  );
}

import { useRef } from "react";
import PosterCard from "./PosterCard";

export default function MovieSlide({ movies = [], onPlay }) {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Panah kiri */}
      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10
                   bg-black/60 hover:bg-black
                   text-white text-3xl px-2 rounded-full"
      >
        ‹
      </button>

      {/* Slider */}
      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-hidden scroll-smooth px-8"
      >
        {movies.map((movie) => (
          <PosterCard
            key={movie.id}
            img={movie.posterImg}
            title={movie.title}
            onClick={() => onPlay(movie)}
          />
        ))}
      </div>

      {/* Panah kanan */}
      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10
                   bg-black/60 hover:bg-black
                   text-white text-3xl px-2 rounded-full"
      >
        ›
      </button>
    </div>
  );
}

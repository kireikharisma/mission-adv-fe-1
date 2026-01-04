import { useRef } from "react";

export default function ArrowSlider({ children }) {
  const ref = useRef(null);

  const slide = (dir) => {
    ref.current.scrollBy({
      left: dir === "left" ? -320 : 320,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => slide("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-40 bg-black/60 px-2 py-4 rounded-r"
      >
        ‹
      </button>

      <div
        ref={ref}
        className="flex gap-4 overflow-x-hidden scroll-smooth px-8"
      >
        {children}
      </div>

      <button
        onClick={() => slide("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-40 bg-black/60 px-2 py-4 rounded-l"
      >
        ›
      </button>
    </div>
  );
}

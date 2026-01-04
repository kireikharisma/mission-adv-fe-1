import { useState } from "react";

export default function LandscapeCard({ img, title, rating, onRemove }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-w-[260px] aspect-[16/9] rounded-xl overflow-hidden">
      {/* IMAGE */}
      <img src={img} alt={title} className="w-full h-full object-cover" />

      {/* GRADIENT OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* TITIK 3 */}
      <div className="absolute top-2 right-2 z-10">
        <button
          className="text-white text-lg bg-black/40 rounded-full w-7 h-7 flex items-center justify-center"
          onClick={(e) => {
            e.stopPropagation();
            setOpen(!open);
          }}
        >
          ⋮
        </button>

        {open && (
          <div
            className="absolute top-8 right-0 min-w-[120px]
                bg-black/90 text-white text-xs rounded-lg px-3 py-2 z-20 text-center"
          >
            <button
              className="text-red-400 hover:text-red-500 "
              onClick={(e) => {
                e.stopPropagation();
                onRemove();
                setOpen(false);
              }}
            >
              Hapus dari daftar
            </button>
          </div>
        )}
      </div>

      {/* JUDUL */}
      <div className="absolute bottom-3 left-3">
        <p className="text-white text-sm font-semibold leading-tight">
          {title}
        </p>
      </div>

      {/* RATING */}
      <div className="absolute bottom-3 right-3">
        <span className="text-white-400 text-xs bg-black/50 px-2 py-1 rounded-full">
          ⭐ {rating}
        </span>
      </div>
    </div>
  );
}

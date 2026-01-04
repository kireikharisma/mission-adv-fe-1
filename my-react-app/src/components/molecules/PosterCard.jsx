import React from "react";

export default function PosterCard({ img, title, onClick }) {
  return (
    <div className="min-w-[160px] cursor-pointer" onClick={onClick}>
      <img
        src={img}
        alt={title}
        className="w-full h-[220px] object-cover rounded-lg"
      />
    </div>
  );
}

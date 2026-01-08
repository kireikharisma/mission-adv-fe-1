import React from "react";
import { useState } from "react";
import LandscapeCard from "../molecules/LandscapeCard";
import ArrowSlider from "../molecules/ArrowSlider";

export default function ContinueWatchingSection({ data = [], onRemove }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  return (
    <section className="mt-8 px-4">
      <h5 className="text-white text-[20px] font-bold mb-4">
        Melanjutkan Tonton Film
      </h5>

      <ArrowSlider>
        {data.map((movie) => (
          <LandscapeCard
            key={movie.id}
            img={movie.landscapeImg}
            title={movie.title}
            rating={movie.rating}
            onRemove={() => onRemove(movie.id)}
          />
        ))}
      </ArrowSlider>
    </section>
  );
}

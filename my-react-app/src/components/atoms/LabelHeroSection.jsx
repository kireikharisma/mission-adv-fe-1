import React from "react";

export default function LabelHeroSection({ title, description }) {
  return (
    <div className="w-[800px] flex flex-col gap-3 text-white">
      <h1 className="text-5xl md:text-6xl font-bold text-white">{title}</h1>
      <p className="text-base md:text-lg text-gray-200 max-w-xl">
        {description}
      </p>
    </div>
  );
}

LabelHeroSection.defaultProps = {
  title: "",
  description: "",
};

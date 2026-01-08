import React from "react";

export default function LabelHeroSection({ title, description }) {
  return (
    <div className="w-full max-w-2xl flex flex-col gap-3 text-white">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
        {title}
      </h1>
      <p className="text-sm sm:text-base md:text-lg text-gray-200">
        {description}
      </p>
    </div>
  );
}

LabelHeroSection.defaultProps = {
  title: "",
  description: "",
};

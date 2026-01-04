import React from "react";
import Star from "../../assets/images/star.png";

export default function Rating({ value = 4.5 }) {
  return (
    <div className="flex items-center gap-1 text-sm text-white">
      <img src={Star} alt="rating star" className="w-3 h-3" />
      <span>{value}/5</span>
    </div>
  );
}

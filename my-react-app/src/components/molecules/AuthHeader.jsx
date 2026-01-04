import React from "react";

export default function AuthHeader({ title, subtitle }) {
  return (
    <div className="text-center mb-2">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-sm opacity-80">{subtitle}</p>
    </div>
  );
}

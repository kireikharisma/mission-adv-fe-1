import React from "react";

export default function Button({
  children,
  variant = "primary",
  icon,
  className = "",
  ...props
}) {
  const variants = {
    primary: "bg-[#0f1e93] text-white",
    google: "bg-white text-black border",
    secondary: "bg-[#22282a] text-white",
    disabled:
      "bg-transparent border border-gray-300 text-gray-400 font-semibold cursor-not-allowed",
  };
  return (
    <button
      className={`
    px-4 py-2 text-sm
    sm:px-5 sm:py-2.5 sm:text-base
    md:px-6 md:py-3 md:text-base
    rounded-full font-semibold
    flex items-center justify-center gap-2
    ${variants[variant]}
    ${className}
  `}
      {...props}
    >
      {icon && <img src={icon} alt="" className="w-5 h-5" />}
      {children}
    </button>
  );
}

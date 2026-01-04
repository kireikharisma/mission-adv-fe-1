import React from "react";
import LogoImg from "../../assets/images/logo.png";

export default function Logo() {
  return (
    <div className="flex items-center justify-center gap-1 mb-3">
      <img src={LogoImg} className="w-7 h-6" />
      <p className="font-bold tracking-wider text-2xl">CHILL</p>
    </div>
  );
}

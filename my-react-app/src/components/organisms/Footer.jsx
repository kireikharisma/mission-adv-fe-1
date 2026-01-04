import React from "react";
import ArrowDown from "../../assets/images/arrow-down-icon.png";
import LogoFooter from "../../assets/images/logo.png";

export default function Footer() {
  return (
    <>
      <footer className="bg-[#151515] text-white p-5 flex flex-col gap-10">
        <div className="footer-logo">
          <div className="flex gap-[3px] py-2">
            <img src={LogoFooter} alt="logo-footer" />
            <p className="font-[Londrina_Solid]">CHILL</p>
          </div>
          <p className="text-sm opacity-80">
            &copy; 2023 Chill All Rights Reserved
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center text-white text-[16px]">
            <span>Genre</span>
            <img src={ArrowDown} alt="arrow-down-icon" />
          </div>
          <div className="flex justify-between items-center text-white text-[16px]">
            <span>Bantuan</span>
            <img src={ArrowDown} alt="arrow-down-icon" />
          </div>
        </div>
      </footer>
    </>
  );
}

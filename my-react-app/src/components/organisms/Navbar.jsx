import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../assets/images/logo.png";
import AvatarImg from "../../assets/images/account-image.png";
import ArrowDown from "../../assets/images/arrow-down-icon.png";
import Avatar from "../atoms/Avatar";
import ProfileDropdown from "../molecules/ProfileDropdown";
import { logout } from "../../utils/auth";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="relative z-50 flex justify-between items-center px-10 h-16 bg-black/70 backdrop-blur-md gap-3">
      <div className="flex items-center gap-3">
        <img src={Logo} alt="logo" className="w-9 h-9" />
        <nav>
          <ul className="flex list-none gap-3">
            <li>
              <a
                className="text-white no-underline text-sm font-medium cursor-pointer leading-[140%] tracking-[0.2px]"
                href="#"
              >
                Series
              </a>
            </li>
            <li>
              <a
                className="text-white no-underline text-sm font-medium cursor-pointer leading-[140%] tracking-[0.2px]"
                href="#"
              >
                Film
              </a>
            </li>
            <li>
              <a
                className="text-white no-underline text-sm font-medium tracking-wide cursor-pointer"
                href="#"
              >
                Daftar Saya
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div
        className="relative flex items-center gap-1 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <Avatar
          src={AvatarImg}
          alt="account-image"
          className="w-8 h-8 rounded-full object-cover bg-white"
        />
        <img src={ArrowDown} alt="arrow-icon" className="w-4 h-4" />
        {open && (
          <div
            className="
      absolute right-0 top-full mt-1
      bg-[#181a1c] text-white
      shadow-lg rounded-md
      w-28 py-2
      z-[9999]
    "
          >
            <button
              className="w-full text-left px-4 py-1 text-sm hover:bg-[#2a2c2e]"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

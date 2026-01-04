import React from "react";
import AvatarImg from "../../assets/images/account-image.png";

export default function Avatar({ onClick }) {
  return (
    <img
      src={AvatarImg}
      className="w-8 h-8 rounded-full cursor-pointer"
      onClick={onClick}
      alt="Profile"
    />
  );
}

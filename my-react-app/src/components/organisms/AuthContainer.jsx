import React from "react";

export default function AuthContainer({ children, bgImage, onSubmit }) {
  return (
    <div
      className="min-h-screen bg-cover bg-center flex justify-center items-center text-white"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="bg-[#181a1cd6] p-6 rounded-md w-[85%] max-w-md">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {children}
        </form>
      </div>
    </div>
  );
}

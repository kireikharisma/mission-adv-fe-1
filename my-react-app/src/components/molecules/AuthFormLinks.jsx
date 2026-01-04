import React from "react";
import { Link } from "react-router-dom";

export default function AuthFormLinks({ type }) {
  return (
    <div className="flex justify-between text-sm">
      {type === "login" ? (
        <span>
          Belum punya akun? <Link to="/register">Daftar</Link>
        </span>
      ) : (
        <span>
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </span>
      )}

      {type === "login" && <Link to="#">Lupa kata sandi?</Link>}
    </div>
  );
}

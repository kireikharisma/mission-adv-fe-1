import React, { useState } from "react";
import AuthContainer from "../components/organisms/AuthContainer";
import Logo from "../components/atoms/Logo";
import AuthHeader from "../components/molecules/AuthHeader";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";
import Divider from "../components/atoms/Divider";
import AuthFormLinks from "../components/molecules/AuthFormLinks";
import BgLogin from "../assets/images/background-login.jpg";
import GoogleLogo from "../assets/images/logo-google.png";
import { login } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // versi super sederhana
    login(username);

    navigate("/"); // setelah login masuk home
  }

  return (
    <AuthContainer bgImage={BgLogin} onSubmit={handleSubmit}>
      <Logo />
      <AuthHeader title="Masuk" subtitle="Selamat datang kembali!" />

      <Input
        label="Username"
        placeholder="Masukkan username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <Input
        label="Kata Sandi"
        type="password"
        placeholder="Masukkan kata sandi"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <AuthFormLinks type="login" />

      <Button variant="primary" type="submit">
        Masuk
      </Button>

      <Divider />

      <Button variant="google" icon={GoogleLogo}>
        Masuk dengan Google
      </Button>
    </AuthContainer>
  );
}

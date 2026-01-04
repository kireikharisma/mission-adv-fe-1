import React, { useState } from "react";
import AuthContainer from "../components/organisms/AuthContainer";
import Logo from "../components/atoms/Logo";
import AuthHeader from "../components/molecules/AuthHeader";
import Input from "../components/atoms/Input";
import Button from "../components/atoms/Button";
import Divider from "../components/atoms/Divider";
import AuthFormLinks from "../components/molecules/AuthFormLinks";
import BgRegister from "../assets/images/background-register.jpg";
import GoogleLogo from "../assets/images/logo-google.png";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  return (
    <AuthContainer bgImage={BgRegister}>
      <Logo />
      <AuthHeader title="Daftar" subtitle="Selamat datang!" />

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

      <Input
        label="Konfirmasi Kata Sandi"
        type="password"
        placeholder="Masukkan kembali kata sandi"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />

      <AuthFormLinks type="register" />

      <Button variant="primary">Daftar</Button>

      <Divider />

      <Button variant="google" icon={GoogleLogo}>
        Daftar dengan Google
      </Button>
    </AuthContainer>
  );
}

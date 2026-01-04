import Header from "../components/organisms/Navbar";
import Footer from "../components/organisms/Footer";
import { Outlet } from "react-router-dom";

export default function HomeLayout() {
  return (
    <div className="bg-black text-white min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 px-4 pt-4">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

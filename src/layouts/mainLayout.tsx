import { Outlet } from "react-router-dom";
//jsx
import Header from "../components/sestions/Header";
import Footer from "../components/sestions/Footer";
export default function MainLayout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

import { Outlet } from "react-router-dom";
//jsx
import Header from "../components/sestions/Header";
import Footer from "../components/sestions/Footer";
export default function MainLayout() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}

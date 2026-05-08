import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto p-4">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
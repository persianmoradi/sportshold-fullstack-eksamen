// Layout: Navbar + <Outlet /> - fælles ramme om alle sider
import { Outlet } from "react-router";
import Navbar from "./Navbar";

function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
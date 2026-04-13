import { Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <nav>Navbar</nav>

      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
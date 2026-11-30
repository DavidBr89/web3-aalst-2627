import { NavLink, Outlet } from "react-router";

const RootLayout = () => {
  return (
    <div>
      <div>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-red-300"
          }>
          Home
        </NavLink>
        <NavLink
          to="/events"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-red-300"
          }>
          Events
        </NavLink>
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-red-300"
          }>
          Favorieten
        </NavLink>
      </div>
      {/* CONTENT */}
      <Outlet />
      <div>
        {/* FOOTER */}
        &copy;2026
      </div>
    </div>
  );
};

export default RootLayout;

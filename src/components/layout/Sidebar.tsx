import { NavLink } from "react-router";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white p-5">

      <h2 className="text-xl font-bold mb-8">
        Admin Panel
      </h2>

      <nav className="space-y-3">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive
              ? "block bg-blue-600 p-3 rounded-md"
              : "block p-3 rounded-md hover:bg-slate-700"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive
              ? "block bg-blue-600 p-3 rounded-md"
              : "block p-3 rounded-md hover:bg-slate-700"
          }
        >
          Users
        </NavLink>

        <NavLink
          to="/settings"
          className={({ isActive }) =>
            isActive
              ? "block bg-blue-600 p-3 rounded-md"
              : "block p-3 rounded-md hover:bg-slate-700"
          }
        >
          Settings
        </NavLink>

      </nav>

    </aside>
  );
}

export default Sidebar;
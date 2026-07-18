import { NavLink } from "react-router-dom";
import { menus } from "./Menu";

export default function Navigation() {
  return (
    <aside className="flex h-screen w-44 flex-none flex-col border-r border-border bg-sidebar">
      <div className="flex h-14 items-center px-4">
        <h1 className="text-base font-medium text-text">Task</h1>
      </div>

      <div className="mx-3 border-t border-border" />

      <ul className="mt-3 list-none space-y-1 px-2">
        {menus.map((menu) => (
          <li key={menu.path}>
            <NavLink
              to={menu.path}
              end={menu.path === "/"}
              className={({ isActive }) =>
                [
                  "block rounded-xl px-3 py-2.5 text-sm transition-colors",
                  isActive
                    ? "bg-menu-active-bg text-menu-active"
                    : "text-menu hover:bg-menu-hover hover:text-text",
                ].join(" ")
              }
            >
              {menu.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

import { menus } from "./Menu";

export default function Navigation() {
  return (
    <aside className="group flex flex-col h-screen w-15 bg-sidebar hover:w-48 transition-all duration-300 overflow-hidden ">
      <div className="flex justify-center py-5 w-full">
        <h1 className="text-text">Task</h1>
      </div>
      <div className="border-t-2 border-border pb-2 mx-2" />
      <ul className="list-none px-2 mt-4 space-y-2 text-text">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <li
              key={menu.title}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-menu-hover cursor-pointer transition-colors"
            >
              <Icon className="text-text flex-none" />
              <span className="whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                { menu.title }
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

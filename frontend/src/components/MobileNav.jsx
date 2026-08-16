import { NavLink } from "react-router-dom";

export default function MobileNav({ navigation }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white lg:hidden">
      <div className="grid grid-cols-5 gap-1 p-2">
        {navigation.slice(0, 5).map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-lg px-2 py-2 text-xs transition ${
                isActive
                  ? "bg-indigo-50 text-indigo-600"
                  : "text-slate-600 hover:bg-slate-50"
              }`
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="truncate font-medium">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

import { LayoutDashboard, Package, ShoppingBag } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/admin", label: "Tổng quan", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Sản phẩm", icon: Package },
  { to: "/admin/orders", label: "Đơn hàng", icon: ShoppingBag },
];

export default function AdminLayout() {
  return (
    <div className="min-h-[calc(100vh-72px)] flex bg-[#f7f8fa]">
      <aside className="w-64 shrink-0 border-r border-slate-200 bg-white px-4 py-6">
        <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
          Admin Panel
        </p>
        <nav className="mt-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#fff0ec] text-[#d94430]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <Outlet />
      </main>
    </div>
  );
}

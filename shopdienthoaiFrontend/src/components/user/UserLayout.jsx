import {
  ChevronRight,
  CircleUserRound,
  ClipboardList,
  Smartphone,
} from "lucide-react";
import { Link, NavLink, Outlet } from "react-router-dom";

const navigationItems = [
  {
    to: "/user",
    label: "Thông tin tài khoản",
    icon: CircleUserRound,
    end: true,
  },
  {
    to: "/user/orders",
    label: "Đơn hàng của tôi",
    icon: ClipboardList,
  },
];

export default function UserLayout() {
  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#f7f8fa] px-4 py-8 text-[#17191d] sm:px-6 sm:py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7">
          <p className="text-sm font-medium text-[#e94f37]">Khu vực khách hàng</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Tài khoản của tôi
          </h1>
          <p className="mt-2 text-sm text-[#777c85]">
            Xem thông tin cá nhân và các đơn hàng của bạn.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-[#e8e9ec] bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-3 border-b border-[#eceef1] px-2 pb-5 pt-1">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#fff0ec] text-[#e94f37]">
                <CircleUserRound size={24} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold">Nguyễn Văn An</p>
                <p className="mt-1 truncate text-xs text-[#858a94]">
                  Khách hàng
                </p>
              </div>
            </div>

            <nav aria-label="Điều hướng tài khoản" className="space-y-1">
              {navigationItems.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#fff0ec] text-[#d9412b]"
                        : "text-[#626873] hover:bg-[#f7f8fa] hover:text-[#17191d]"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                  <ChevronRight className="ml-auto" size={16} />
                </NavLink>
              ))}
            </nav>

            <Link
              to="/"
              className="mt-5 flex items-center gap-3 border-t border-[#eceef1] px-3 pt-5 text-sm font-medium text-[#626873] transition hover:text-[#e94f37]"
            >
              <Smartphone size={18} />
              Tiếp tục mua sắm
            </Link>
          </aside>

          <section className="min-w-0">
            <Outlet />
          </section>
        </div>
      </div>
    </main>
  );
}

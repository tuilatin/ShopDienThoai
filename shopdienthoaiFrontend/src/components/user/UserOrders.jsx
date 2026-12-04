import { ArrowRight, CalendarDays, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";

const orders = [
  {
    id: "DH-2026-0128",
    date: "28/11/2026",
    items: "iPhone 16 Pro 256GB, Ốp lưng MagSafe",
    total: "29.490.000 ₫",
    status: "Đang giao",
    statusClass: "bg-blue-50 text-blue-700",
  },
  {
    id: "DH-2026-0106",
    date: "19/11/2026",
    items: "Samsung Galaxy Buds3",
    total: "3.290.000 ₫",
    status: "Đã giao",
    statusClass: "bg-green-50 text-green-700",
  },
  {
    id: "DH-2026-0091",
    date: "12/11/2026",
    items: "Củ sạc nhanh 25W",
    total: "490.000 ₫",
    status: "Đã giao",
    statusClass: "bg-green-50 text-green-700",
  },
];

export default function UserOrders() {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#e8e9ec] bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-[#eceef1] px-5 py-5 sm:px-7">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0ec] text-[#e94f37]">
          <PackageCheck size={20} />
        </span>
        <div>
          <h2 className="text-lg font-bold">Đơn hàng của tôi</h2>
          <p className="mt-1 text-sm text-[#858a94]">
            Theo dõi trạng thái và xem thông tin các đơn hàng.
          </p>
        </div>
      </div>

      <div className="divide-y divide-[#eceef1]">
        {orders.map((order) => (
          <div key={order.id} className="p-5 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold">{order.id}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#858a94]">
                  <CalendarDays size={14} />
                  {order.date}
                </p>
              </div>
              <span
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${order.statusClass}`}
              >
                {order.status}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#626873]">
              {order.items}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0f1f3] pt-4">
              <p className="text-sm text-[#626873]">
                Tổng tiền{" "}
                <span className="ml-1 font-bold text-[#e94f37]">
                  {order.total}
                </span>
              </p>
              <Link
                to={`/user/orders/${order.id}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e94f37] transition hover:text-[#c83b28]"
              >
                Chi tiết đơn hàng
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-[#eceef1] bg-[#fafafa] px-5 py-3 text-xs text-[#858a94] sm:px-7">
        Thông tin đơn hàng minh họa giao diện.
      </div>
    </article>
  );
}

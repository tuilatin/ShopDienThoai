import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  PackageCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

const orderItems = [
  {
    name: "iPhone 16 Pro 256GB",
    detail: "Titan tự nhiên",
    quantity: 1,
    price: 28_990_000,
  },
  {
    name: "Ốp lưng MagSafe",
    detail: "Trong suốt",
    quantity: 1,
    price: 500_000,
  },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);

export default function UserOrderDetail() {
  const { orderId } = useParams();

  return (
    <div className="space-y-5">
      <Link
        to="/user/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#626873] transition hover:text-[#e94f37]"
      >
        <ArrowLeft size={17} />
        Quay lại đơn hàng
      </Link>

      <article className="overflow-hidden rounded-2xl border border-[#e8e9ec] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#eceef1] px-5 py-5 sm:px-7">
          <div>
            <p className="text-xs font-medium text-[#858a94]">Mã đơn hàng</p>
            <h2 className="mt-1 text-lg font-bold">{orderId}</h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Truck size={14} />
            Đang giao
          </span>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:px-7">
          <div className="flex gap-3 rounded-xl bg-[#f7f8fa] p-4">
            <CalendarDays size={18} className="mt-0.5 shrink-0 text-[#e94f37]" />
            <div>
              <p className="text-xs text-[#858a94]">Ngày đặt hàng</p>
              <p className="mt-1 text-sm font-semibold">28/11/2026</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-xl bg-[#f7f8fa] p-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-[#e94f37]" />
            <div>
              <p className="text-xs text-[#858a94]">Địa chỉ giao hàng</p>
              <p className="mt-1 text-sm font-semibold leading-5">
                12 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#eceef1] px-5 py-5 sm:px-7">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <PackageCheck size={17} className="text-[#e94f37]" />
            Sản phẩm trong đơn
          </h3>
          <div className="divide-y divide-[#eceef1]">
            {orderItems.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 py-4 sm:gap-4"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f7f8fa] text-[#9096a0]">
                  <Smartphone size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="mt-1 text-xs text-[#858a94]">{item.detail}</p>
                  <p className="mt-1 text-xs text-[#858a94]">
                    Số lượng: {item.quantity}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold">
                  {formatCurrency(item.price)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#eceef1] bg-[#fafafa] px-5 py-5 sm:px-7">
          <div className="ml-auto max-w-sm space-y-2 text-sm">
            <div className="flex justify-between gap-4 text-[#626873]">
              <span>Tạm tính</span>
              <span>{formatCurrency(29_490_000)}</span>
            </div>
            <div className="flex justify-between gap-4 text-[#626873]">
              <span>Phí vận chuyển</span>
              <span>Miễn phí</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-[#e8e9ec] pt-3 font-bold">
              <span>Tổng cộng</span>
              <span className="text-[#e94f37]">
                {formatCurrency(29_490_000)}
              </span>
            </div>
          </div>
          <p className="mt-4 text-right text-xs text-[#858a94]">
            Chi tiết đơn hàng minh họa giao diện.
          </p>
        </div>
      </article>
    </div>
  );
}

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays, PackageCheck } from "lucide-react";
import { Link } from "react-router-dom";
import apiClient from "../../api/apiClient";

const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("vi-VN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value))
    : "";

export default function UserOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiClient
      .get("/donhang")
      .then(({ data }) => setOrders(data))
      .catch((error) =>
        setErrorMessage(
          error.response?.data?.message ||
            "Không thể tải danh sách đơn hàng.",
        ),
      )
      .finally(() => setIsLoading(false));
  }, []);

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

      {errorMessage && (
        <p className="px-5 py-4 text-sm text-red-600 sm:px-7">{errorMessage}</p>
      )}
      {isLoading && (
        <p className="px-5 py-8 text-center text-sm text-[#858a94] sm:px-7">
          Đang tải đơn hàng...
        </p>
      )}
      {!isLoading && !errorMessage && orders.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-[#858a94] sm:px-7">
          Bạn chưa có đơn hàng nào.
        </p>
      )}
      <div className="divide-y divide-[#eceef1]">
        {orders.map((order) => (
          <div key={order.maDonHang} className="p-5 sm:px-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold">{order.maDonHang}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#858a94]">
                  <CalendarDays size={14} />
                  {formatDate(order.ngayDatHang)}
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                {order.trangThai}
              </span>
            </div>

            <p className="mt-4 text-sm leading-6 text-[#626873]">
              {order.chiTiet
                ?.map((item) => `${item.tenSanPham} (x${item.soLuong})`)
                .join(", ")}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0f1f3] pt-4">
              <p className="text-sm text-[#626873]">
                Tổng tiền{" "}
                <span className="ml-1 font-bold text-[#e94f37]">
                  {formatCurrency(order.tongTien)}
                </span>
              </p>
              <Link
                to={`/user/orders/${order.maDonHang}`}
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

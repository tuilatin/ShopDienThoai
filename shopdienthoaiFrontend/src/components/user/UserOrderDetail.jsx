import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  PackageCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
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

export default function UserOrderDetail() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    apiClient
      .get(`/donhang/${orderId}`)
      .then(({ data }) => setOrder(data))
      .catch((error) =>
        setErrorMessage(
          error.response?.data?.message ||
            "Không thể tải chi tiết đơn hàng.",
        ),
      )
      .finally(() => setIsLoading(false));
  }, [orderId]);

  if (isLoading) {
    return <p className="py-12 text-center text-sm text-[#858a94]">Đang tải đơn hàng...</p>;
  }

  if (errorMessage || !order) {
    return (
      <div className="space-y-4">
        <Link
          to="/user/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#626873]"
        >
          <ArrowLeft size={17} />
          Quay lại đơn hàng
        </Link>
        <p className="rounded-xl border border-red-100 bg-red-50 p-5 text-sm text-red-600">
          {errorMessage || "Không tìm thấy đơn hàng."}
        </p>
      </div>
    );
  }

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
            <h2 className="mt-1 text-lg font-bold">{order.maDonHang}</h2>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
            <Truck size={14} />
            {order.trangThai}
          </span>
        </div>

        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:px-7">
          <div className="flex gap-3 rounded-xl bg-[#f7f8fa] p-4">
            <CalendarDays size={18} className="mt-0.5 shrink-0 text-[#e94f37]" />
            <div>
              <p className="text-xs text-[#858a94]">Ngày đặt hàng</p>
              <p className="mt-1 text-sm font-semibold">
                {formatDate(order.ngayDatHang)}
              </p>
            </div>
          </div>
          <div className="flex gap-3 rounded-xl bg-[#f7f8fa] p-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-[#e94f37]" />
            <div>
              <p className="text-xs text-[#858a94]">Địa chỉ giao hàng</p>
              <p className="mt-1 text-sm font-semibold leading-5">
                {order.diaChiGiaoHang}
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
            {order.chiTiet.map((item) => (
              <div
                key={item.maChiTiet}
                className="flex items-center gap-3 py-4 sm:gap-4"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#f7f8fa] text-[#9096a0]">
                  <Smartphone size={22} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.tenSanPham}</p>
                  <p className="mt-1 text-xs text-[#858a94]">Mã: {item.maSanPham}</p>
                  <p className="mt-1 text-xs text-[#858a94]">
                    Số lượng: {item.soLuong}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold">
                  {formatCurrency(item.thanhTien)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#eceef1] bg-[#fafafa] px-5 py-5 sm:px-7">
          <div className="ml-auto max-w-sm space-y-2 text-sm">
            <div className="flex justify-between gap-4 text-[#626873]">
              <span>Tạm tính</span>
              <span>{formatCurrency(order.tongTien)}</span>
            </div>
            <div className="flex justify-between gap-4 text-[#626873]">
              <span>Phí vận chuyển</span>
              <span>Miễn phí</span>
            </div>
            <div className="flex justify-between gap-4 border-t border-[#e8e9ec] pt-3 font-bold">
              <span>Tổng cộng</span>
              <span className="text-[#e94f37]">
                {formatCurrency(order.tongTien)}
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Search,
  User,
  X,
} from "lucide-react";
import apiClient from "../../api/apiClient";

const statuses = ["Chờ xử lý", "Đang xử lý", "Đang giao", "Hoàn thành", "Đã hủy"];

const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value || 0);

const formatDate = (value) =>
  value
    ? new Intl.DateTimeFormat("vi-VN", {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(value))
    : "";

const statusClassName = (status) => {
  if (status === "Hoàn thành") return "bg-emerald-50 text-emerald-700";
  if (status === "Đã hủy") return "bg-red-50 text-red-700";
  if (status === "Đang giao") return "bg-violet-50 text-violet-700";
  if (status === "Đang xử lý") return "bg-amber-50 text-amber-700";
  return "bg-blue-50 text-blue-700";
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const loadOrders = async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.get("/donhang/admin");
      setOrders(data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Không thể tải danh sách đơn hàng.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const filteredOrders = useMemo(() => {
    const normalizedKeyword = keyword.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = !statusFilter || order.trangThai === statusFilter;
      const matchesKeyword =
        !normalizedKeyword ||
        order.maDonHang?.toLowerCase().includes(normalizedKeyword) ||
        order.tenKhachHang?.toLowerCase().includes(normalizedKeyword) ||
        order.soDienThoai?.toLowerCase().includes(normalizedKeyword);
      return matchesStatus && matchesKeyword;
    });
  }, [orders, keyword, statusFilter]);

  const openOrder = async (orderId) => {
    try {
      const { data } = await apiClient.get(`/donhang/admin/${orderId}`);
      setSelectedOrder(data);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Không thể tải chi tiết đơn hàng.",
      );
    }
  };

  const updateStatus = async (nextStatus) => {
    if (!selectedOrder) return;
    setIsUpdating(true);
    setErrorMessage("");
    try {
      const { data } = await apiClient.patch(
        `/donhang/${selectedOrder.maDonHang}/trang-thai`,
        { trangThai: nextStatus },
      );
      setSelectedOrder(data);
      setOrders((current) =>
        current.map((order) =>
          order.maDonHang === data.maDonHang ? data : order,
        ),
      );
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || "Không thể cập nhật trạng thái.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e94f37]">
          Quản trị cửa hàng
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Quản lý đơn hàng</h1>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <label className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={keyword}
            onChange={(event) => setKeyword(event.target.value)}
            placeholder="Tìm mã đơn, khách hàng, số điện thoại..."
            className="h-10 w-full rounded-lg border border-slate-200 pl-10 pr-3 text-sm outline-none focus:border-blue-400"
          />
        </label>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="h-10 rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-blue-400"
        >
          <option value="">Tất cả trạng thái</option>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {errorMessage && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {isLoading ? (
          <p className="py-12 text-center text-sm text-slate-500">Đang tải đơn hàng...</p>
        ) : filteredOrders.length === 0 ? (
          <p className="py-12 text-center text-sm text-slate-500">
            Không tìm thấy đơn hàng phù hợp.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Mã đơn</th>
                  <th className="px-5 py-3">Khách hàng</th>
                  <th className="px-5 py-3">Ngày đặt</th>
                  <th className="px-5 py-3">Tổng tiền</th>
                  <th className="px-5 py-3">Trạng thái</th>
                  <th className="w-12 px-3 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((order) => (
                  <tr key={order.maDonHang} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-bold text-slate-800">
                      {order.maDonHang}
                    </td>
                    <td className="px-5 py-4">
                      <p className="font-medium">{order.tenKhachHang || "Không rõ"}</p>
                      <p className="mt-1 text-xs text-slate-500">{order.soDienThoai}</p>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {formatDate(order.ngayDatHang)}
                    </td>
                    <td className="px-5 py-4 font-semibold text-[#e94f37]">
                      {formatCurrency(order.tongTien)}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusClassName(order.trangThai)}`}
                      >
                        {order.trangThai}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <button
                        type="button"
                        aria-label={`Xem đơn ${order.maDonHang}`}
                        onClick={() => openOrder(order.maDonHang)}
                        className="grid size-8 place-items-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      >
                        <ChevronRight size={17} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/30">
          <button
            type="button"
            aria-label="Đóng chi tiết đơn hàng"
            className="absolute inset-0"
            onClick={() => setSelectedOrder(null)}
          />
          <aside className="relative h-full w-full max-w-lg overflow-y-auto bg-white shadow-xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
              <div>
                <p className="text-xs text-slate-500">Chi tiết đơn hàng</p>
                <h2 className="mt-0.5 font-bold">{selectedOrder.maDonHang}</h2>
              </div>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => setSelectedOrder(null)}
                className="grid size-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <section className="rounded-xl bg-slate-50 p-4">
                <p className="mb-3 text-sm font-bold">Cập nhật trạng thái</p>
                <select
                  value={selectedOrder.trangThai}
                  disabled={isUpdating}
                  onChange={(event) => updateStatus(event.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-400"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </section>

              <section className="grid gap-3 rounded-xl border border-slate-200 p-4 text-sm">
                <div className="flex gap-2">
                  <User size={16} className="mt-0.5 shrink-0 text-[#e94f37]" />
                  <span>{selectedOrder.tenKhachHang || "Không rõ"}</span>
                </div>
                <div className="flex gap-2">
                  <Phone size={16} className="mt-0.5 shrink-0 text-[#e94f37]" />
                  <span>{selectedOrder.soDienThoai || "Chưa có số điện thoại"}</span>
                </div>
                {selectedOrder.email && (
                  <div className="flex gap-2">
                    <Mail size={16} className="mt-0.5 shrink-0 text-[#e94f37]" />
                    <span>{selectedOrder.email}</span>
                  </div>
                )}
                <div className="flex gap-2">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#e94f37]" />
                  <span>{selectedOrder.diaChiGiaoHang}</span>
                </div>
                <div className="flex gap-2">
                  <CalendarDays size={16} className="mt-0.5 shrink-0 text-[#e94f37]" />
                  <span>{formatDate(selectedOrder.ngayDatHang)}</span>
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-bold">Sản phẩm</h3>
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {selectedOrder.chiTiet?.map((item) => (
                    <div
                      key={item.maChiTiet}
                      className="flex items-center justify-between gap-4 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold">{item.tenSanPham}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.maSanPham} · SL: {item.soLuong}
                        </p>
                      </div>
                      <p className="shrink-0 text-sm font-bold">
                        {formatCurrency(item.thanhTien)}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="font-semibold">Tổng cộng</span>
                <span className="text-xl font-bold text-[#e94f37]">
                  {formatCurrency(selectedOrder.tongTien)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

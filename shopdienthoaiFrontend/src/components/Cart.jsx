import { useEffect, useState } from "react";
import { Minus, Plus, Smartphone, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { getGuestCart, saveGuestCart } from "../lib/cartStorage";
import apiClient from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

const formatCurrency = (value) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0,
  }).format(value);

export default function Cart() {
  const [items, setItems] = useState(getGuestCart());
  const [diaChiGiaoHang, setDiaChiGiaoHang] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    if (user?.diaChi) {
      setDiaChiGiaoHang(user.diaChi);
    }
  }, [user]);

  const total = items.reduce(
    (sum, item) => sum + item.giaBan * item.quantity,
    0,
  );

  function removeItem(maSanPham) {
    const updatedItems = items.filter((item) => item.maSanPham !== maSanPham);
    setItems(updatedItems);
    saveGuestCart(updatedItems);
  }

  function updateQuantity(maSanPham, newQuantity) {
    const updatedItems = items.map((item) =>
      maSanPham === item.maSanPham ? { ...item, quantity: newQuantity } : item,
    );
    setItems(updatedItems);
    saveGuestCart(updatedItems);
  }

  async function tienHanhDatHang() {
    setErrorMessage("");
    if (!sessionStorage.getItem("jwtToken")) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    setShowCheckout(true);
  }

  async function submitOrder(event) {
    event.preventDefault();
    if (!diaChiGiaoHang.trim()) {
      setErrorMessage("Vui lòng nhập địa chỉ giao hàng.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      await apiClient.post("/donhang", {
        diaChiGiaoHang: diaChiGiaoHang.trim(),
        items: items.map((item) => ({
          maSanPham: item.maSanPham,
          soLuong: item.quantity,
        })),
      });
      saveGuestCart([]);
      setItems([]);
      navigate("/user/orders", {
        replace: true,
        state: { orderCreated: true },
      });
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message ||
          "Không thể tạo đơn hàng. Vui lòng thử lại.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-[#f7f8fa] px-4 py-8 text-[#17191d] sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-7 border-b border-[#e3e5e9] pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e94f37]">
            Đơn hàng của bạn
          </p>
          <h1 className="mt-1 text-2xl font-semibold">Giỏ hàng</h1>
          <p className="mt-1 text-sm text-[#777c85]">{items.length} sản phẩm</p>
        </div>

        {items.length === 0 ? (
          <p className="py-12 text-center text-[#777c85]">
            Giỏ hàng đang trống.
          </p>
        ) : (
          <>
            <div>
              {items.map((item) => (
                <article
                  key={item.maSanPham}
                  className="grid gap-4 border-b border-[#e3e5e9] py-5 sm:grid-cols-[minmax(0,1fr)_150px_120px_120px_36px] sm:items-center"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="grid size-20 shrink-0 place-items-center bg-white text-[#9ba1aa]">
                      <Smartphone size={32} strokeWidth={1.4} />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-semibold leading-5">
                        {item.tenSanPham}
                      </h2>
                      <p className="mt-1 text-xs text-[#858a94]">
                        Mã: {item.maSanPham}
                      </p>
                      <p className="mt-2 text-sm font-semibold text-[#e94f37] sm:hidden">
                        {formatCurrency(item.giaBan * item.quantity)}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-xs text-[#858a94] sm:hidden">
                      Số lượng
                    </p>
                    <div className="inline-flex h-9 items-center border border-[#dfe1e5] bg-white">
                      <button
                        type="button"
                        aria-label={`Giảm số lượng ${item.tenSanPham}`}
                        disabled={item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(
                            item.maSanPham,
                            Math.max(1, item.quantity - 1),
                          )
                        }
                        className="grid size-9 place-items-center text-[#555b65] transition hover:bg-[#f1f2f4] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        min="1"
                        aria-label={`Số lượng ${item.tenSanPham}`}
                        value={item.quantity}
                        onChange={(event) =>
                          updateQuantity(
                            item.maSanPham,
                            Math.max(1, Number(event.target.value) || 1),
                          )
                        }
                        className="h-full w-11 border-x border-[#e7e8eb] text-center text-sm outline-none"
                      />
                      <button
                        type="button"
                        aria-label={`Tăng số lượng ${item.tenSanPham}`}
                        className="grid size-9 place-items-center text-[#555b65] transition hover:bg-[#f1f2f4]"
                        onClick={() =>
                          updateQuantity(item.maSanPham, item.quantity + 1)
                        }
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="hidden text-sm text-[#555b65] sm:block">
                    {formatCurrency(item.giaBan)}
                  </div>
                  <div className="text-sm font-semibold">
                    <span className="mr-2 text-xs font-normal text-[#858a94] sm:hidden">
                      Thành tiền:
                    </span>
                    {formatCurrency(item.giaBan * item.quantity)}
                  </div>
                  <button
                    type="button"
                    aria-label={`Xóa ${item.tenSanPham} khỏi giỏ hàng`}
                    onClick={() => {
                      removeItem(item.maSanPham);
                    }}
                    className="grid size-9 place-items-center text-[#858a94] transition hover:bg-[#fff0ec] hover:text-[#c74430]"
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>

            <div className="ml-auto mt-6 flex max-w-sm items-center justify-between border-t border-[#dfe1e5] pt-5">
              <span className="font-semibold">Tổng cộng</span>
              <span className="text-xl font-bold text-[#e94f37]">
                {formatCurrency(total)}
              </span>
            </div>
            <div className="mt-5 flex justify-end">
              <Button
                className="bg-[#e34e37] text-white hover:bg-[#d9412b]"
                onClick={() => tienHanhDatHang()}
              >
                Tiến hành đặt hàng
              </Button>
            </div>

            {showCheckout && (
              <form
                onSubmit={submitOrder}
                className="mt-6 ml-auto max-w-sm rounded-xl border border-[#e3e5e9] bg-white p-5"
              >
                <h2 className="font-bold">Thông tin giao hàng</h2>
                {user?.tenKhachHang && (
                  <p className="mt-2 text-sm text-[#626873]">
                    Người nhận: {user.tenKhachHang}
                  </p>
                )}
                {user?.soDienThoai && (
                  <p className="mt-1 text-sm text-[#626873]">
                    Số điện thoại: {user.soDienThoai}
                  </p>
                )}
                <label className="mt-4 block text-sm font-medium">
                  Địa chỉ giao hàng
                </label>
                <textarea
                  value={diaChiGiaoHang}
                  onChange={(event) => setDiaChiGiaoHang(event.target.value)}
                  maxLength={255}
                  rows={3}
                  className="mt-2 w-full rounded-lg border border-[#dfe1e5] px-3 py-2 text-sm outline-none focus:border-[#e94f37]"
                  placeholder="Nhập địa chỉ nhận hàng"
                />
                {errorMessage && (
                  <p className="mt-3 text-sm text-red-600">{errorMessage}</p>
                )}
                <div className="mt-4 flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowCheckout(false)}
                  >
                    Hủy
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#e34e37] text-white hover:bg-[#d9412b]"
                  >
                    {isSubmitting ? "Đang đặt hàng..." : "Xác nhận đặt hàng"}
                  </Button>
                </div>
              </form>
            )}
          </>
        )}
      </div>
    </main>
  );
}

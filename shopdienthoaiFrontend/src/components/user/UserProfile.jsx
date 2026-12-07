import { useAuth } from "../../context/AuthContext";
import { AtSign, MapPin, Phone, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

export default function UserProfile() {
  const { user } = useAuth();

  const profileFields = [
    {
      label: "Họ và tên",
      value: user?.tenKhachHang || "Chưa có thông tin",
      icon: UserRound,
    },
    {
      label: "Số điện thoại",
      value: user?.soDienThoai || "Chưa có thông tin",
      icon: Phone,
    },
    { label: "Email", value: user?.email || "Chưa có thông tin", icon: AtSign },
    {
      label: "Địa chỉ nhận hàng",
      value: user?.diaChi || "Chưa có thông tin",
      icon: MapPin,
      wide: true,
    },
  ];

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e8e9ec] bg-white shadow-sm">
      <div className="flex items-start gap-3 border-b border-[#eceef1] px-5 py-5 sm:px-7">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#fff0ec] text-[#e94f37]">
          <UserRound size={20} />
        </span>
        <div>
          <h2 className="text-lg font-bold">Thông tin tài khoản</h2>
          <p className="mt-1 text-sm text-[#858a94]">
            Thông tin cá nhân và liên hệ của bạn.
          </p>
        </div>
        <Link
          to="/profile"
          state={{ editing: true }}
          className="ml-auto shrink-0 rounded-lg bg-[#e94f37] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#d9432d]"
        >
          Sửa thông tin tài khoản
        </Link>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-7">
        {profileFields.map(({ label, value, icon: Icon, wide }) => (
          <div
            key={label}
            className={`rounded-xl border border-[#eceef1] bg-white p-4 ${
              wide ? "sm:col-span-2" : ""
            }`}
          >
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-[#858a94]">
              <Icon size={15} className="text-[#e94f37]" />
              {label}
            </div>
            <p className="break-words text-sm font-semibold text-[#30343b]">
              {value}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

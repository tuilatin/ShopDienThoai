import { AtSign, MapPin, Phone, UserRound } from "lucide-react";

const profileFields = [
  { label: "Họ và tên", value: "Nguyễn Văn An", icon: UserRound },
  { label: "Số điện thoại", value: "0901 234 567", icon: Phone },
  { label: "Email", value: "nguyenvanan@email.com", icon: AtSign },
  {
    label: "Địa chỉ nhận hàng",
    value: "12 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
    icon: MapPin,
    wide: true,
  },
];

export default function UserProfile() {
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

import { useState } from "react";
import apiClient from "../api/apiClient";
import { useAuth } from "../context/AuthContext";

const initialProfile = {
  maTaiKhoan: "",
  tenDangNhap: "",
  vaiTro: "",
  maKhachHang: "",
  tenKhachHang: "",
  soDienThoai: "",
  email: "",
  diaChi: "",
};

export default function Profile() {
  const { user, isLoading, loadError, updateUser } = useAuth();
  const [profileDraft, setProfileDraft] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const profile = profileDraft ?? {
    ...initialProfile,
    ...user,
    email: user?.email ?? "",
    diaChi: user?.diaChi ?? "",
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfileDraft((currentProfile) => ({
      ...(currentProfile ?? profile),
      [name]: value,
    }));
    setErrorMessage("");
    setSuccessMessage("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await apiClient.put("/auth/me", {
        tenKhachHang: profile.tenKhachHang.trim(),
        soDienThoai: profile.soDienThoai.trim(),
        email: profile.email.trim(),
        diaChi: profile.diaChi.trim(),
      });
      const updatedProfile = {
        ...initialProfile,
        ...response.data,
        email: response.data.email ?? "",
        diaChi: response.data.diaChi ?? "",
      };
      setProfileDraft(updatedProfile);
      updateUser(updatedProfile);
      setIsEditing(false);
      setSuccessMessage("Đã cập nhật thông tin tài khoản.");
    } catch (error) {
      console.error("Lỗi cập nhật hồ sơ:", error);
      setErrorMessage(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Không thể cập nhật hồ sơ. Vui lòng thử lại.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <p className="mx-auto max-w-2xl p-6">Đang tải hồ sơ...</p>;
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Thông tin tài khoản</h1>
        {(profile.maKhachHang || profile.vaiTro === "CUSTOMER") &&
          !isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Sửa thông tin
            </button>
          )}
      </div>
      {(errorMessage || loadError) && (
        <p role="alert" className="mb-4 rounded bg-red-50 p-3 text-red-700">
          {errorMessage || loadError}
        </p>
      )}
      {successMessage && (
        <p
          role="status"
          className="mb-4 rounded bg-green-50 p-3 text-green-700"
        >
          {successMessage}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-slate-200 bg-white p-5"
      >
        <label className="flex flex-col gap-1 text-sm font-medium">
          Tên đăng nhập
          <input
            value={profile.tenDangNhap}
            readOnly
            className="rounded border border-slate-300 bg-slate-100 px-3 py-2 font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Vai trò
          <input
            value={profile.vaiTro}
            readOnly
            className="rounded border border-slate-300 bg-slate-100 px-3 py-2 font-normal"
          />
        </label>

        {profile.maKhachHang || profile.vaiTro === "CUSTOMER" ? (
          <>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Họ và tên
              <input
                name="tenKhachHang"
                value={profile.tenKhachHang}
                onChange={handleChange}
                disabled={!isEditing || isSaving}
                maxLength={100}
                required
                className="rounded border border-slate-300 px-3 py-2 font-normal disabled:cursor-not-allowed disabled:bg-slate-100"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Số điện thoại
              <input
                name="soDienThoai"
                type="tel"
                value={profile.soDienThoai}
                onChange={handleChange}
                disabled={!isEditing || isSaving}
                minLength={8}
                maxLength={20}
                pattern="[0-9+()\-\s]{8,20}"
                required
                className="rounded border border-slate-300 px-3 py-2 font-normal disabled:cursor-not-allowed disabled:bg-slate-100"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Email
              <input
                name="email"
                type="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing || isSaving}
                maxLength={100}
                className="rounded border border-slate-300 px-3 py-2 font-normal disabled:cursor-not-allowed disabled:bg-slate-100"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-medium">
              Địa chỉ
              <textarea
                name="diaChi"
                value={profile.diaChi}
                onChange={handleChange}
                disabled={!isEditing || isSaving}
                maxLength={255}
                rows={3}
                className="resize-y rounded border border-slate-300 px-3 py-2 font-normal disabled:cursor-not-allowed disabled:bg-slate-100"
              />
            </label>
            {isEditing && (
              <button
                type="submit"
                disabled={isSaving}
                className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
            )}
          </>
        ) : (
          <p className="rounded bg-slate-50 p-3 text-sm text-slate-600">
            Tài khoản này chưa liên kết hồ sơ khách hàng.
          </p>
        )}
      </form>
    </main>
  );
}

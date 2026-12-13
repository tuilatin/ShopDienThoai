package com.shopdienthoaiAPI.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public final class DonHangDto {
    private DonHangDto() {}

    public record CheckoutItem(
            @Size(max = 5, message = "Mã sản phẩm không hợp lệ.")
            @NotBlank(message = "Mã sản phẩm không được để trống.")
            String maSanPham,
            @Positive(message = "Số lượng phải lớn hơn 0.")
            Integer soLuong
    ) {}

    public record CheckoutRequest(
            @NotBlank(message = "Địa chỉ giao hàng không được để trống.")
            @Size(max = 255, message = "Địa chỉ giao hàng tối đa 255 ký tự.")
            String diaChiGiaoHang,
            @NotEmpty(message = "Giỏ hàng không được để trống.")
            @Valid
            List<CheckoutItem> items
    ) {}

    public record ItemResponse(
            String maChiTiet,
            String maSanPham,
            String tenSanPham,
            Integer soLuong,
            BigDecimal donGia,
            BigDecimal thanhTien
    ) {}

    public record Response(
            String maDonHang,
            Instant ngayDatHang,
            BigDecimal tongTien,
            String trangThai,
            String diaChiGiaoHang,
            List<ItemResponse> chiTiet
    ) {}
}
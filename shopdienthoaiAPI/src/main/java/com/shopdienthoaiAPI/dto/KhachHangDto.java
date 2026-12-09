package com.shopdienthoaiAPI.dto;

import jakarta.validation.constraints.Size;

import java.io.Serializable;
import java.time.Instant;

/**
 * DTO for {@link com.shopdienthoaiAPI.entity.KhachHang}
 */
public record KhachHangDto(@Size(max = 5) String maKhachHang, @Size(max = 100) String tenKhachHang,
                           @Size(max = 20) String soDienThoai, @Size(max = 100) String email,
                           @Size(max = 255) String diaChi, Instant ngayTao) implements Serializable {
}
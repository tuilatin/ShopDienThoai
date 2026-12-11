package com.shopdienthoaiAPI.repository;

import com.shopdienthoaiAPI.entity.KhachHang;
import jakarta.validation.constraints.Size;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface KhachHangRepository extends JpaRepository<KhachHang, String> {
    Optional<KhachHang> findTopByOrderByMaKhachHangDesc();

    KhachHang findKhachHangByMaKhachHang(@Size(max = 5) String maKhachHang);
}
package com.shopdienthoaiAPI.repository;

import com.shopdienthoaiAPI.entity.DonHang;
import com.shopdienthoaiAPI.entity.KhachHang;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DonHangRepository extends JpaRepository<DonHang, String> {
    Optional<DonHang> findTopByOrderByMaDonHangDesc();
    List<DonHang> findByMaKhachHangOrderByNgayDatHangDesc(KhachHang khachHang);
    List<DonHang> findAllByOrderByNgayDatHangDesc();
}
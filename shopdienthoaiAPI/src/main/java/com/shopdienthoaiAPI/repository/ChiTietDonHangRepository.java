package com.shopdienthoaiAPI.repository;

import com.shopdienthoaiAPI.entity.ChiTietDonHang;
import com.shopdienthoaiAPI.entity.DonHang;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ChiTietDonHangRepository extends JpaRepository<ChiTietDonHang, String> {
    Optional<ChiTietDonHang> findTopByOrderByMaChiTietDesc();
    List<ChiTietDonHang> findByDonHang(DonHang donHang);
}

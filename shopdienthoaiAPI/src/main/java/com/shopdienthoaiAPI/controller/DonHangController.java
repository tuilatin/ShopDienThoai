package com.shopdienthoaiAPI.controller;

import com.shopdienthoaiAPI.dto.DonHangDto;
import com.shopdienthoaiAPI.entity.ChiTietDonHang;
import com.shopdienthoaiAPI.entity.DonHang;
import com.shopdienthoaiAPI.entity.KhachHang;
import com.shopdienthoaiAPI.entity.SanPham;
import com.shopdienthoaiAPI.entity.TaiKhoan;
import com.shopdienthoaiAPI.repository.ChiTietDonHangRepository;
import com.shopdienthoaiAPI.repository.DonHangRepository;
import com.shopdienthoaiAPI.repository.SanPhamRepository;
import com.shopdienthoaiAPI.repository.TaiKhoanRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/donhang")
@RequiredArgsConstructor
public class DonHangController {
    private final DonHangRepository donHangRepository;
    private final ChiTietDonHangRepository chiTietDonHangRepository;
    private final SanPhamRepository sanPhamRepository;
    private final TaiKhoanRepository taiKhoanRepository;

    @PostMapping
    @Transactional
    public ResponseEntity<DonHangDto.Response> create(
            Authentication authentication,
            @Valid @RequestBody DonHangDto.CheckoutRequest request
    ) {
        TaiKhoan taiKhoan = taiKhoanRepository.findTaiKhoanByTenDangNhap(authentication.getName());
        if (taiKhoan == null || taiKhoan.getKhachHang() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Tài khoản chưa có thông tin khách hàng.");
        }

        KhachHang khachHang = taiKhoan.getKhachHang();
        DonHang donHang = new DonHang();
        donHang.setMaDonHang(generateOrderId());
        donHang.setMaKhachHang(khachHang);
        donHang.setNgayDatHang(Instant.now());
        donHang.setTrangThai("Chờ xử lý");
        donHang.setDiaChiGiaoHang(request.diaChiGiaoHang().trim());

        BigDecimal tongTien = BigDecimal.ZERO;
        List<ChiTietDonHang> chiTietList = new ArrayList<>();
        int detailSequence = chiTietDonHangRepository.findTopByOrderByMaChiTietDesc()
                .map(chiTiet -> Integer.parseInt(chiTiet.getMaChiTiet().substring(2)))
                .orElse(0);

        for (DonHangDto.CheckoutItem item : request.items()) {
            SanPham sanPham = sanPhamRepository.findByMaSanPham(item.maSanPham())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                            "Không tìm thấy sản phẩm " + item.maSanPham()));
            if (sanPham.getSoLuongTon() < item.soLuong()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Sản phẩm " + sanPham.getTenSanPham() + " không đủ tồn kho.");
            }

            sanPham.setSoLuongTon(sanPham.getSoLuongTon() - item.soLuong());
            sanPhamRepository.save(sanPham);

            ChiTietDonHang chiTiet = new ChiTietDonHang();
            detailSequence++;
            chiTiet.setMaChiTiet(String.format("CT%03d", detailSequence));
            chiTiet.setDonHang(donHang);
            chiTiet.setSanPham(sanPham);
            chiTiet.setSoLuong(item.soLuong());
            chiTiet.setDonGia(sanPham.getGiaBan());
            chiTietList.add(chiTiet);
            tongTien = tongTien.add(sanPham.getGiaBan()
                    .multiply(BigDecimal.valueOf(item.soLuong())));
        }

        donHang.setTongTien(tongTien);
        donHangRepository.save(donHang);
        chiTietDonHangRepository.saveAll(chiTietList);
        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(donHang, chiTietList));
    }

    @GetMapping
    @Transactional(readOnly = true)
    public List<DonHangDto.Response> findMyOrders(Authentication authentication) {
        TaiKhoan taiKhoan = taiKhoanRepository.findTaiKhoanByTenDangNhap(authentication.getName());
        if (taiKhoan == null || taiKhoan.getKhachHang() == null) {
            return List.of();
        }
        return donHangRepository.findByMaKhachHangOrderByNgayDatHangDesc(taiKhoan.getKhachHang())
                .stream()
                .map(donHang -> toResponse(donHang,
                        chiTietDonHangRepository.findByDonHang(donHang)))
                .toList();
    }

    @GetMapping("/{maDonHang}")
    @Transactional(readOnly = true)
    public DonHangDto.Response findMyOrder(
            Authentication authentication,
            @PathVariable String maDonHang
    ) {
        TaiKhoan taiKhoan = taiKhoanRepository.findTaiKhoanByTenDangNhap(authentication.getName());
        if (taiKhoan == null || taiKhoan.getKhachHang() == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy đơn hàng.");
        }

        DonHang donHang = donHangRepository.findById(maDonHang)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Không tìm thấy đơn hàng."
                ));
        if (!donHang.getMaKhachHang().getMaKhachHang()
                .equals(taiKhoan.getKhachHang().getMaKhachHang())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Không tìm thấy đơn hàng.");
        }

        return toResponse(
                donHang,
                chiTietDonHangRepository.findByDonHang(donHang)
        );
    }

    @GetMapping("/admin")
    @Transactional(readOnly = true)
    public List<DonHangDto.AdminResponse> findAllOrdersForAdmin() {
        return donHangRepository.findAllByOrderByNgayDatHangDesc()
                .stream()
                .map(donHang -> toAdminResponse(
                        donHang,
                        chiTietDonHangRepository.findByDonHang(donHang)
                ))
                .toList();
    }

    @GetMapping("/admin/{maDonHang}")
    @Transactional(readOnly = true)
    public DonHangDto.AdminResponse findOrderForAdmin(@PathVariable String maDonHang) {
        DonHang donHang = donHangRepository.findById(maDonHang)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Không tìm thấy đơn hàng."
                ));
        return toAdminResponse(
                donHang,
                chiTietDonHangRepository.findByDonHang(donHang)
        );
    }

    @PatchMapping("/{maDonHang}/trang-thai")
    @Transactional
    public DonHangDto.AdminResponse updateStatus(
            @PathVariable String maDonHang,
            @Valid @RequestBody DonHangDto.StatusRequest request
    ) {
        List<String> allowedStatuses = List.of(
                "Chờ xử lý",
                "Đang xử lý",
                "Đang giao",
                "Hoàn thành",
                "Đã hủy"
        );
        String newStatus = request.trangThai().trim();
        if (!allowedStatuses.contains(newStatus)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Trạng thái đơn hàng không hợp lệ.");
        }

        DonHang donHang = donHangRepository.findById(maDonHang)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Không tìm thấy đơn hàng."
                ));
        String oldStatus = donHang.getTrangThai();

        List<ChiTietDonHang> chiTietList = chiTietDonHangRepository.findByDonHang(donHang);
        if (!"Đã hủy".equals(oldStatus) && "Đã hủy".equals(newStatus)) {
            for (ChiTietDonHang chiTiet : chiTietList) {
                SanPham sanPham = chiTiet.getSanPham();
                sanPham.setSoLuongTon(sanPham.getSoLuongTon() + chiTiet.getSoLuong());
                sanPhamRepository.save(sanPham);
            }
        } else if ("Đã hủy".equals(oldStatus) && !"Đã hủy".equals(newStatus)) {
            for (ChiTietDonHang chiTiet : chiTietList) {
                SanPham sanPham = chiTiet.getSanPham();
                if (sanPham.getSoLuongTon() < chiTiet.getSoLuong()) {
                    throw new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Sản phẩm " + sanPham.getTenSanPham() + " không đủ tồn kho."
                    );
                }
                sanPham.setSoLuongTon(sanPham.getSoLuongTon() - chiTiet.getSoLuong());
                sanPhamRepository.save(sanPham);
            }
        }

        donHang.setTrangThai(newStatus);
        donHangRepository.save(donHang);
        return toAdminResponse(donHang, chiTietList);
    }

    private String generateOrderId() {
        return donHangRepository.findTopByOrderByMaDonHangDesc()
                .map(donHang -> nextId(donHang.getMaDonHang(), "DH"))
                .orElse("DH001");
    }

    private String generateDetailId() {
        return chiTietDonHangRepository.findTopByOrderByMaChiTietDesc()
                .map(chiTiet -> nextId(chiTiet.getMaChiTiet(), "CT"))
                .orElse("CT001");
    }

    private String nextId(String currentId, String prefix) {
        int number = Integer.parseInt(currentId.substring(prefix.length())) + 1;
        return String.format("%s%03d", prefix, number);
    }

    private DonHangDto.Response toResponse(DonHang donHang, List<ChiTietDonHang> chiTietList) {
        List<DonHangDto.ItemResponse> items = chiTietList.stream()
                .map(chiTiet -> new DonHangDto.ItemResponse(
                        chiTiet.getMaChiTiet(),
                        chiTiet.getSanPham().getMaSanPham(),
                        chiTiet.getSanPham().getTenSanPham(),
                        chiTiet.getSoLuong(),
                        chiTiet.getDonGia(),
                        chiTiet.getDonGia().multiply(BigDecimal.valueOf(chiTiet.getSoLuong()))
                ))
                .toList();
        return new DonHangDto.Response(
                donHang.getMaDonHang(),
                donHang.getNgayDatHang(),
                donHang.getTongTien(),
                donHang.getTrangThai(),
                donHang.getDiaChiGiaoHang(),
                items
        );
    }

    private DonHangDto.AdminResponse toAdminResponse(DonHang donHang, List<ChiTietDonHang> chiTietList) {
        List<DonHangDto.ItemResponse> items = chiTietList.stream()
                .map(chiTiet -> new DonHangDto.ItemResponse(
                        chiTiet.getMaChiTiet(),
                        chiTiet.getSanPham().getMaSanPham(),
                        chiTiet.getSanPham().getTenSanPham(),
                        chiTiet.getSoLuong(),
                        chiTiet.getDonGia(),
                        chiTiet.getDonGia().multiply(BigDecimal.valueOf(chiTiet.getSoLuong()))
                ))
                .toList();
        KhachHang khachHang = donHang.getMaKhachHang();
        return new DonHangDto.AdminResponse(
                donHang.getMaDonHang(),
                donHang.getNgayDatHang(),
                donHang.getTongTien(),
                donHang.getTrangThai(),
                donHang.getDiaChiGiaoHang(),
                khachHang != null ? khachHang.getMaKhachHang() : null,
                khachHang != null ? khachHang.getTenKhachHang() : null,
                khachHang != null ? khachHang.getSoDienThoai() : null,
                khachHang != null ? khachHang.getEmail() : null,
                items
        );
    }
}

package com.shopdienthoaiAPI.controller;

import com.shopdienthoaiAPI.entity.DonHang;
import com.shopdienthoaiAPI.repository.DonHangRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@Controller
@RequestMapping("/api/v1/donhang")
@RequiredArgsConstructor
public class DonHangController {
    private DonHangRepository donHangRepository;

//    @PostMapping
//    public DonHang themDonHang(@RequestBody DonHang donHang) {}
}

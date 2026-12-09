package com.shopdienthoaiAPI.dto;

import jakarta.validation.constraints.Size;
import lombok.Value;


import java.io.Serializable;

/**
 * DTO for {@link com.shopdienthoaiAPI.entity.DonHang}
 */
@Value
public class DonHangDto{
  public record Request(@Size(max = 5) String maDonHang, KhachHangDto maKhachHang){
  }
}
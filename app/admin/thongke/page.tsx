"use client";
import { useEffect, useState } from "react";

const API = "http://localhost:3001/api/thongke";

export default function ThongKe() {
  const [tongquan, setTongQuan] = useState<any>(null);
  const [topSP, setTopSP] = useState<any[]>([]);
  const [doanhthu, setDoanhThu] = useState<any[]>([]);

  const loadData = async () => {
    try {
      const [tq, sp, dt] = await Promise.all([
        fetch(`${API}/tongquan`).then((res) => res.json()),
        fetch(`${API}/top-sanpham`).then((res) => res.json()),
        fetch(`${API}/doanhthu-ngay`).then((res) => res.json()),
      ]);

      setTongQuan(tq);
      setTopSP(sp);
      setDoanhThu(dt);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <>
      <link rel="stylesheet" href="/css/thongke.css" />
      <div className="container">
        <h1 className="title">📊 Thống kê hệ thống</h1>

        {/* ===== TỔNG QUAN ===== */}
        <div className="grid">
          <div className="card">Đơn hàng: {tongquan?.tongDonHang}</div>
          <div className="card">
            Doanh thu: {tongquan?.tongDoanhThu?.toLocaleString()} đ
          </div>
          <div className="card">Khách hàng: {tongquan?.tongKhachHang}</div>
          <div className="card">Sản phẩm: {tongquan?.tongSanPham}</div>
        </div>

        {/* ===== TOP SẢN PHẨM ===== */}
        <h2>🔥 Sản phẩm bán chạy</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Tên</th>
              <th>Số lượng bán</th>
            </tr>
          </thead>
          <tbody>
            {topSP.map((sp, i) => (
              <tr key={i}>
                <td>{sp.TenQ}</td>
                <td>{sp.TongBan}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ===== DOANH THU ===== */}
        <h2>📈 Doanh thu theo ngày</h2>
        <table className="table">
          <thead>
            <tr>
              <th>Ngày</th>
              <th>Doanh thu</th>
            </tr>
          </thead>
          <tbody>
            {doanhthu.map((d, i) => (
              <tr key={i}>
                <td>{d.ngay}</td>
                <td>{d.doanhthu?.toLocaleString()} đ</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

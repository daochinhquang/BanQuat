"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:3001/api/donhangban";

export default function QuanLyDonHang() {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    // 1. Hàm tải dữ liệu có kèm Token bảo mật
    const loadData = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(API_BASE, {
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (res.status === 401 || res.status === 403) {
                router.push("/home/dangnhap");
                return;
            }

            if (!res.ok) throw new Error("Không thể kết nối đến server");
            const result = await res.json();
            setData(result);
        } catch (error) {
            console.error("Lỗi tải đơn hàng:", error);
        } finally {
            setLoading(false);
        }
    };

    // 2. Kiểm tra quyền truy cập khi vào trang
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("user_role");

        if (!token || role !== "admin") {
            router.push("/home/dangnhap");
        } else {
            loadData();
        }
    }, []);

    // 3. Hàm xóa đơn hàng (Hủy đơn)
    const handleDelete = async (maDHB: number) => {
        if (confirm(`Bạn có chắc chắn muốn hủy đơn hàng ${maDHB}?`)) {
            const token = localStorage.getItem("token");
            try {
                const res = await fetch(`${API_BASE}/${maDHB}`, {
                    method: "DELETE",
                    headers: { "Authorization": `Bearer ${token}` }
                });

                if (res.ok) {
                    alert("Hủy đơn hàng thành công!");
                    loadData();
                } else {
                    const err = await res.json();
                    alert("Lỗi: " + (err.error || "Không thể hủy đơn hàng"));
                }
            } catch (error) {
                alert("Không thể kết nối đến server để xóa.");
            }
        }
    };

    return (
        <>
            <link rel="stylesheet" href="/css/admin_sp.css" />
            <div className="container">
                <div className="divheader">
                    <h1 className="title">Quản Lý Đơn Hàng</h1>
                    <button className="btn btn-add" onClick={() => window.print()}>
                        In báo cáo
                    </button>
                </div>

                <table className="table">
                    <thead className="table-header">
                        <tr>
                            <th>Mã Đơn</th>
                            <th>Khách Hàng</th>
                            <th className="text-center">Ảnh</th>
                            <th>Sản Phẩm</th>
                            <th className="text-center">SL</th>
                            <th>Đơn Giá</th>
                            <th>Thành Tiền</th>
                            <th className="text-center">Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={8} className="text-center">Đang tải dữ liệu đơn hàng...</td></tr>
                        ) : data.length > 0 ? (
                            data.map((item) => (
                                <tr key={`${item.MaDHB}-${item.MaQ}`} className="table-row">
                                    <td className="font-bold">{item.MaDHB}</td>
                                    <td>{item.HoTen}</td>
                                    <td className="text-center">
                                        {item.HinhAnh ? (
                                            <img
                                                src={item.HinhAnh.includes('-')
                                                    ? `http://localhost:3001/uploads/${item.HinhAnh}`
                                                    : `/Img/${item.HinhAnh}`}
                                                width="50"
                                                height="50"
                                                className="product-img"
                                                alt={item.TenQ}
                                            />
                                        ) : (
                                            <div style={{ width: 50, height: 50, background: '#eee', margin: 'auto' }}>N/A</div>
                                        )}
                                    </td>
                                    <td>{item.TenQ}</td>
                                    <td className="text-center">{item.SoLuong}</td>
                                    <td>{item.DonGia?.toLocaleString()} ₫</td>
                                    <td className="font-bold text-success">
                                        {(item.SoLuong * item.DonGia)?.toLocaleString()} ₫
                                    </td>
                                    <td className="text-center">
                                        <button
                                            className="btn btn-delete"
                                            onClick={() => handleDelete(item.MaDHB)}
                                        >
                                            Hủy
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan={8} className="text-center">Chưa có dữ liệu đơn hàng.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:3001/api/quat";

export default function QuanLySanPham() {
    const [data, setData] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editing, setEditing] = useState<any>(null);
    const [file, setFile] = useState<File | null>(null);

    // 2. Sử dụng isMounted để đảm bảo chỉ render phía Client (sửa lỗi Hydration)
    const [isMounted, setIsMounted] = useState(false);
    const router = useRouter();

    const loadData = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/home/dangnhap");
            return;
        }

        try {
            const res = await fetch(API_BASE, {
                // 3. Gửi Token trong Header Authorization
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (res.status === 401 || res.status === 403) {
                localStorage.removeItem("token");
                return router.push("/home/dangnhap");
            }

            if (res.ok) {
                const json = await res.json();
                setData(json);
            }
        } catch (error) {
            console.error("Lỗi khi tải dữ liệu:", error);
        }
    };

    useEffect(() => {
        setIsMounted(true);
        const token = localStorage.getItem("token");

        // Chặn truy cập trái phép ngay lập tức
        if (!token) {
            router.push("/home/dangnhap");
        } else {
            loadData();
        }
    }, [router]);

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem("token");
        if (!token) return;

        const formData = new FormData();
        formData.append("MaQ", editing.MaQ);
        formData.append("TenQ", editing.TenQ);
        formData.append("DonGia", editing.DonGia || 0);
        formData.append("SoLuongTon", editing.SoLuongTon || 0);
        formData.append("MaLQ", editing.MaLQ);
        formData.append("MoTa", editing.MoTa || "");
        if (file) formData.append("HinhAnh", file);

        const method = editing.isNew ? "POST" : "PUT";
        const url = editing.isNew ? API_BASE : `${API_BASE}/${editing.MaQ}`;

        try {
            const res = await fetch(url, {
                method,
                body: formData,
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (res.ok) {
                alert("Lưu thành công!");
                setIsModalOpen(false);
                setFile(null);
                loadData();
            } else {
                const err = await res.json();
                alert("Lỗi: " + (err.error || "Không thể thực hiện"));
            }
        } catch (error) {
            alert("Lỗi kết nối server");
        }
    };

    const handleDelete = async (maQ: number) => {
        if (!confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) return;
        const token = localStorage.getItem("token");

        try {
            const res = await fetch(`${API_BASE}/${maQ}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (res.ok) {
                loadData();
            }
        } catch (error) {
            console.error("Lỗi khi xóa:", error);
        }
    };

    // 4. Trả về null nếu đang trong quá trình render phía Server để tránh lỗi Hydration
    if (!isMounted) return null;

    return (
        <>
            <link rel="stylesheet" href="/css/admin_sp.css" />
            <div className="container">
                <div className="divheader">
                    <h1 className="title">Quản Lý Sản Phẩm (Admin)</h1>
                    <button className="btn btn-add" onClick={() => {
                        setEditing({ isNew: true, MaLQ: 1, SoLuongTon: 0, MoTa: "" });
                        setIsModalOpen(true);
                    }}> + Thêm sản phẩm </button>
                </div>

                <table className="table">
                    <thead className="table-header">
                        <tr>
                            <th>Ảnh</th>
                            <th>Mã</th>
                            <th>Tên quạt</th>
                            <th>Giá</th>
                            <th>Tồn kho</th>
                            <th>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((q) => (
                            <tr key={q.MaQ} className="table-row">
                                <td className="text-center">
                                    <img
                                        src={q.HinhAnh?.includes('-')
                                            ? `http://localhost:3001/uploads/${q.HinhAnh}`
                                            : `/img/${q.HinhAnh}`}
                                        width="50"
                                        alt={q.TenQ}
                                    />
                                </td>
                                <td>{q.MaQ}</td>
                                <td>{q.TenQ}</td>
                                <td>{q.DonGia?.toLocaleString()}đ</td>
                                <td>{q.SoLuongTon}</td>
                                <td>
                                    <button className="btn btn-edit" onClick={() => {
                                        setEditing({ ...q, isNew: false });
                                        setIsModalOpen(true);
                                    }}>Sửa</button>
                                    <button className="btn btn-delete" onClick={() => handleDelete(q.MaQ)}>Xóa</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {isModalOpen && (
                    <div className="modal-overlay">
                        <div className="modal">
                            <h2>{editing.isNew ? "Thêm mới sản phẩm" : "Chỉnh sửa sản phẩm"}</h2>
                            <form onSubmit={handleSave}>
                                <div className="form-group">
                                    <label>Mã (MaQ):</label>
                                    <input
                                        value={editing.MaQ || ""}
                                        onChange={e => setEditing({ ...editing, MaQ: e.target.value })}
                                        disabled={!editing.isNew}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Tên quạt:</label>
                                    <input
                                        value={editing.TenQ || ""}
                                        onChange={e => setEditing({ ...editing, TenQ: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Mã loại:</label>
                                    <input
                                        type="number"
                                        value={editing.MaLQ || ""}
                                        onChange={e => setEditing({ ...editing, MaLQ: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Giá:</label>
                                    <input
                                        type="number"
                                        value={editing.DonGia || ""}
                                        onChange={e => setEditing({ ...editing, DonGia: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Tồn kho:</label>
                                    <input
                                        type="number"
                                        value={editing.SoLuongTon || ""}
                                        onChange={e => setEditing({ ...editing, SoLuongTon: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Mô tả:</label>
                                    <textarea
                                        rows={4}
                                        value={editing.MoTa || ""}
                                        onChange={e => setEditing({ ...editing, MoTa: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Ảnh sản phẩm:</label>
                                    <input
                                        type="file"
                                        onChange={e => setFile(e.target.files?.[0] || null)}
                                    />
                                </div>
                                <div className="modal-actions">
                                    <button type="button" className="btn btn-cancel" onClick={() => setIsModalOpen(false)}>Hủy</button>
                                    <button type="submit" className="btn btn-save">Lưu lại</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
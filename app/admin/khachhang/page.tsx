"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:3001/api/khachhang";

interface KhachHang {
  MaKH: number;
  HoTen: string;
  SDT: string;
  Email: string;
}

export default function QuanLyKhachHang() {
  const [data, setData] = useState<KhachHang[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ Fix hydration
  const [isMounted, setIsMounted] = useState(false);

  const router = useRouter();

  // ================= LOAD DATA =================
  const loadData = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/home/dangnhap");
      return;
    }

    try {
      const res = await fetch(API_BASE, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // giống Quat
      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem("token");
        return router.push("/home/dangnhap");
      }

      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        const err = await res.text();
        console.error("SERVER ERROR:", err);
      }
    } catch (error) {
      console.error("Lỗi load KH:", error);
    }
  };

  // ================= CHECK LOGIN =================
  useEffect(() => {
    setIsMounted(true);

    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/home/dangnhap");
    } else {
      loadData();
    }
  }, [router]);

  // ================= DELETE =================
  const handleDelete = async (maKH: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa khách hàng?")) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_BASE}/${maKH}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        loadData();
      }
    } catch (error) {
      console.error("Lỗi xóa:", error);
    }
  };

  // ================= SAVE =================
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) return;

    const method = editing.isNew ? "POST" : "PUT";
    const url = editing.isNew ? API_BASE : `${API_BASE}/${editing.MaKH}`;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          MaKH: editing.MaKH,
          HoTen: editing.HoTen,
          SDT: editing.SDT,
          Email: editing.Email,
        }),
      });

      if (res.ok) {
        alert("Lưu thành công!");
        setIsModalOpen(false);
        loadData();
      } else {
        const err = await res.json();
        alert(err.error || "Lỗi");
      }
    } catch {
      alert("Lỗi server");
    }
  };

  // ================= FIX HYDRATION =================
  if (!isMounted) return null;

  return (
    <>
      <link rel="stylesheet" href="/css/admin_sp.css" />

      <div className="container">
        <div className="divheader">
          <h1 className="title">Quản lý khách hàng</h1>
          <button
            className="btn btn-add"
            onClick={() => {
              setEditing({
                isNew: true,
                MaKH: "",
                HoTen: "",
                SDT: "",
                Email: "",
              });
              setIsModalOpen(true);
            }}
          >
            + Thêm khách hàng
          </button>
        </div>

        <table className="table">
          <thead className="table-header">
            <tr>
              <th>Mã</th>
              <th>Họ tên</th>
              <th>SĐT</th>
              <th>Email</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {data.map((kh) => (
              <tr key={kh.MaKH}>
                <td>{kh.MaKH}</td>
                <td>{kh.HoTen}</td>
                <td>{kh.SDT}</td>
                <td>{kh.Email}</td>
                <td>
                  <button
                    className="btn btn-edit"
                    onClick={() => {
                      setEditing({ ...kh, isNew: false });
                      setIsModalOpen(true);
                    }}
                  >
                    Sửa
                  </button>

                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(kh.MaKH)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{editing.isNew ? "Thêm KH" : "Sửa KH"}</h2>

            <form onSubmit={handleSave}>
              <input
                placeholder="Mã KH"
                value={editing.MaKH}
                disabled={!editing.isNew}
                onChange={(e) =>
                  setEditing({ ...editing, MaKH: e.target.value })
                }
              />

              <input
                placeholder="Họ tên"
                value={editing.HoTen}
                onChange={(e) =>
                  setEditing({ ...editing, HoTen: e.target.value })
                }
              />

              <input
                placeholder="SĐT"
                value={editing.SDT}
                onChange={(e) =>
                  setEditing({ ...editing, SDT: e.target.value })
                }
              />

              <input
                placeholder="Email"
                value={editing.Email}
                onChange={(e) =>
                  setEditing({ ...editing, Email: e.target.value })
                }
              />

              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit">Lưu</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

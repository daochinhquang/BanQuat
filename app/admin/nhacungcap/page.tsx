"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const API_BASE = "http://localhost:3001/api/nhacungcap";

interface NhaCungCap {
  MaNCC: number;
  TenNCC: string;
  DiaChi: string;
  SDT: string;
}

export default function QuanLyNhaCungCap() {
  const [data, setData] = useState<NhaCungCap[]>([]);
  const [editing, setEditing] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ✅ FIX lỗi hydration giống Quat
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

      // ✅ xử lý giống Quat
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
      console.error("Lỗi load NCC:", error);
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
  const handleDelete = async (maNCC: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa?")) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_BASE}/${maNCC}`, {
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
    const url = editing.isNew ? API_BASE : `${API_BASE}/${editing.MaNCC}`;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          MaNCC: editing.MaNCC,
          TenNCC: editing.TenNCC,
          DiaChi: editing.DiaChi,
          SDT: editing.SDT,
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
          <h1 className="title">Quản lý nhà cung cấp</h1>
          <button
            className="btn btn-add"
            onClick={() => {
              setEditing({
                isNew: true,
                MaNCC: "",
                TenNCC: "",
                DiaChi: "",
                SDT: "",
              });
              setIsModalOpen(true);
            }}
          >
            + Thêm nhà cung cấp
          </button>
        </div>

        <table className="table">
          <thead className="table-header">
            <tr>
              <th>Mã</th>
              <th>Tên NCC</th>
              <th>Địa chỉ</th>
              <th>SĐT</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {data.map((ncc) => (
              <tr key={ncc.MaNCC}>
                <td>{ncc.MaNCC}</td>
                <td>{ncc.TenNCC}</td>
                <td>{ncc.DiaChi}</td>
                <td>{ncc.SDT}</td>
                <td>
                  <button
                    className="btn btn-edit"
                    onClick={() => {
                      setEditing({ ...ncc, isNew: false });
                      setIsModalOpen(true);
                    }}
                  >
                    Sửa
                  </button>

                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(ncc.MaNCC)}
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
            <h2>{editing.isNew ? "Thêm NCC" : "Sửa NCC"}</h2>

            <form onSubmit={handleSave}>
              <input
                placeholder="Mã NCC"
                value={editing.MaNCC}
                disabled={!editing.isNew}
                onChange={(e) =>
                  setEditing({ ...editing, MaNCC: e.target.value })
                }
              />

              <input
                placeholder="Tên NCC"
                value={editing.TenNCC}
                onChange={(e) =>
                  setEditing({ ...editing, TenNCC: e.target.value })
                }
              />

              <input
                placeholder="Địa chỉ"
                value={editing.DiaChi}
                onChange={(e) =>
                  setEditing({ ...editing, DiaChi: e.target.value })
                }
              />

              <input
                placeholder="SĐT"
                value={editing.SDT}
                onChange={(e) =>
                  setEditing({ ...editing, SDT: e.target.value })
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

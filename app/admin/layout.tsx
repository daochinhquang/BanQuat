"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  // Bảo mật: Nếu không có admin_user thì đá về trang đăng nhập
  // useEffect(() => {
  //     const admin = localStorage.getItem("admin_user");
  //     if (!admin) {
  //         router.push("/home/dangnhap");
  //     }
  // }, [router]);

  const menu = [
    { name: "Quản lý sản phẩm", path: "/admin" },
    { name: "Quản lý đơn hàng", path: "/admin/qldonhang" },
    { name: "Quản lý nhà cung cấp", path: "/admin/nhacungcap" },
    { name: "Quản lý khách hàng", path: "/admin/khachhang" },
    { name: "Thống kê", path: "/admin/thongke" },
  ];

  const handleLogout = () => {
    localStorage.clear(); // Xóa sạch để không bị lưu trạng thái sang trang home
    alert("Bạn đã đăng xuất thành công!");
    router.push("/home/dangnhap");
  };

  return (
    <>
      <link rel="stylesheet" href="/css/admin.css" />

      <div className="admin-container">
        {/* SIDEBAR */}
        <div className="admin-sidebar">
          <h2 className="admin-title">ADMIN</h2>
          {menu.map((item, index) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={index}
                href={item.path}
                style={{ textDecoration: "none" }}
              >
                <div
                  className={`admin-menu-item ${isActive ? "admin-menu-active" : ""}`}
                >
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>

        {/* CONTENT */}
        <div className="admin-content">
          <div className="admin-header">
            <h3>Trang quản trị</h3>
            <button className="admin-logout" onClick={handleLogout}>
              Đăng xuất
            </button>
          </div>

          {/* MAIN */}
          <div className="admin-main">{children}</div>
        </div>
      </div>
    </>
  );
}

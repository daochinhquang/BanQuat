// "use client";
// import { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// export default function DangNhapPage() {
//     const [tenDN, setTenDN] = useState("");
//     const [matKhau, setMatKhau] = useState("");
//     const [message, setMessage] = useState("");
//     const router = useRouter();

//     useEffect(() => {
//         const role = localStorage.getItem("user_role");
//         const name = localStorage.getItem("user_name");
//         if (name && role) {
//             if (role === "admin") router.replace("/admin");
//             else router.push("/home");
//         }
//     }, [router]);

//     const handleLogin = async (e: React.FormEvent) => {
//         e.preventDefault();
//         try {
//             const res = await fetch("http://localhost:3001/api/auth/login", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ TenDangNhap: tenDN, MatKhau: matKhau })
//             });
//             const data = await res.json();

//             if (res.ok) {
//                 localStorage.clear();
//                 localStorage.setItem("token", data.token);
//                 localStorage.setItem("user_name", data.user);
//                 localStorage.setItem("user_role", data.role);

//                 if (data.role === "admin") router.push("/admin");
//                 else router.push("/home");
//             } else {
//                 setMessage(data.error || "Sai tên đăng nhập hoặc mật khẩu!");
//             }
//         } catch (error) {
//             setMessage("Lỗi hệ thống kết nối cơ sở dữ liệu");
//         }
//     };

//     return (
//         <>
//             <link rel="stylesheet" href="/css/DangNhap.css" />
//             <div className="container-dn">
//                 <form onSubmit={handleLogin}>
//                     <table className="tabledn">
//                         <thead>
//                             <tr>
//                                 <th colSpan={2}><h1>ĐĂNG NHẬP</h1></th>
//                             </tr>
//                         </thead>
//                         <tbody>
//                             <tr>
//                                 <td colSpan={2} className="Measege_box">
//                                     {message}
//                                 </td>
//                             </tr>
//                             <tr className="trchu">
//                                 <td className="tdchu">Tên đăng nhập:</td>
//                                 <td className="tdinput">
//                                     <input
//                                         type="text"
//                                         value={tenDN}
//                                         onChange={(e) => setTenDN(e.target.value)}
//                                         required
//                                     />
//                                 </td>
//                             </tr>
//                             <tr className="trchu">
//                                 <td className="tdchu">Mật khẩu:</td>
//                                 <td className="tdinput">
//                                     <input
//                                         type="password"
//                                         value={matKhau}
//                                         onChange={(e) => setMatKhau(e.target.value)}
//                                         required
//                                     />
//                                 </td>
//                             </tr>
//                             <tr className="trchudn">
//                                 <td colSpan={2}>
//                                     <div className="group-button">
//                                         <button type="submit">Đăng nhập</button>
//                                         <button type="button" onClick={() => router.push("/home")}>Thoát</button>
//                                     </div>
//                                 </td>
//                             </tr>
//                             <tr className="divdktd">
//                                 <td colSpan={2}>
//                                     <div className="divdkt">
//                                         <p>Chưa có tài khoản? <Link href="/dang-ky">Đăng ký ngay</Link></p>
//                                         <p><Link href="/quen-mat-khau" className="divq">Quên mật khẩu?</Link></p>
//                                     </div>
//                                 </td>
//                             </tr>
//                         </tbody>
//                     </table>
//                 </form>
//             </div>
//         </>
//     );
// }

"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DangNhapPage() {
  const [tenDN, setTenDN] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [message, setMessage] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("user_role");

    // ✅ chỉ cần check token là đủ
    if (token && role) {
      if (role === "admin") router.replace("/admin");
      else router.replace("/home");
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3001/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          TenDangNhap: tenDN,
          MatKhau: matKhau,
        }),
      });

      const data = await res.json();

      // ❌ check lỗi trước
      if (!res.ok) {
        setMessage(data.error || "Sai tài khoản hoặc mật khẩu!");
        return;
      }

      // 🔥 QUAN TRỌNG NHẤT
      if (!data.token) {
        setMessage("Lỗi: server không trả token!");
        return;
      }

      // ✅ lưu dữ liệu
      localStorage.clear();
      localStorage.setItem("token", data.token);
      localStorage.setItem("user_name", data.user);
      localStorage.setItem("user_role", data.role);

      console.log("TOKEN:", data.token); // 👉 debug

      // cập nhật UI
      window.dispatchEvent(new Event("storage"));

      // chuyển trang
      if (data.role === "admin") router.replace("/admin");
      else router.replace("/home");
    } catch (error) {
      console.error(error);
      setMessage("Lỗi kết nối server!");
    }
  };

  return (
    <>
      <link rel="stylesheet" href="/css/DangNhap.css" />

      <div className="container-dn">
        <form onSubmit={handleLogin}>
          <table className="tabledn">
            <thead>
              <tr>
                <th colSpan={2}>
                  <h1>ĐĂNG NHẬP</h1>
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td colSpan={2} className="Measege_box">
                  {message}
                </td>
              </tr>

              <tr className="trchu">
                <td className="tdchu">Tên đăng nhập:</td>
                <td className="tdinput">
                  <input
                    type="text"
                    value={tenDN}
                    onChange={(e) => setTenDN(e.target.value)}
                    required
                  />
                </td>
              </tr>

              <tr className="trchu">
                <td className="tdchu">Mật khẩu:</td>
                <td className="tdinput">
                  <input
                    type="password"
                    value={matKhau}
                    onChange={(e) => setMatKhau(e.target.value)}
                    required
                  />
                </td>
              </tr>

              <tr className="trchudn">
                <td colSpan={2}>
                  <div className="group-button">
                    <button type="submit">Đăng nhập</button>
                    <button type="button" onClick={() => router.push("/home")}>
                      Thoát
                    </button>
                  </div>
                </td>
              </tr>

              <tr className="divdktd">
                <td colSpan={2}>
                  <div className="divdkt">
                    <p>
                      Chưa có tài khoản?{" "}
                      <Link href="/dang-ky">Đăng ký ngay</Link>
                    </p>
                    <p>
                      <Link href="/quen-mat-khau" className="divq">
                        Quên mật khẩu?
                      </Link>
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      </div>
    </>
  );
}

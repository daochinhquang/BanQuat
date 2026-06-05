// "use client";
// import { useEffect, useState } from "react";
// import Link from "next/link";

// export default function HomeLayout({ children }: { children: React.ReactNode }) {
//   const [userName, setUserName] = useState<string | null>(null);

//   const checkUser = () => {
//     const role = localStorage.getItem("user_role");
//     const name = localStorage.getItem("user_name");

//     // Chỉ hiển thị tên người dùng nếu không phải là admin
//     if (role !== "admin") {
//       setUserName(name);
//     } else {
//       setUserName(null);
//     }
//   };

//   useEffect(() => {
//     checkUser();
//     window.addEventListener("storage", checkUser);
//     return () => window.removeEventListener("storage", checkUser);
//   }, []);

//   const handleLogout = () => {
//     localStorage.clear();
//     setUserName(null);
//     window.location.href = "/home/dangnhap";
//   };

//   return (
//     <>
//       <link rel="stylesheet" href="/css/TrangChu.css" />
//       <link rel="stylesheet" href="/free/fonts/basic/boxicons.min.css" />

//       <div className="divdc">
//         <div className="divtc">
//           <ul className="ulth">
//             <li className="lict">
//               <a href="/home">
//                 <img className="imglogo" src="/img/logo-quat.png" alt="" />
//               </a>
//             </li>
//             <li className="litk">
//               <div className="divntk">
//                 <input type="text" placeholder="Bạn tìm gì" />
//                 <i className="bx bx-search ntk">
//                 </i>
//               </div>
//             </li>
//             <li className="lich">
//               <i className="bx bxs-phone dt">
//               </i> (028) 62 83 9999/0901192212
//             </li>

//             <li className="lich">
//               {userName ? (
//                 <div className="icon-nd">
//                   <i className="bx bxs-user-circle dn"></i>
//                   <span className="tennd">{userName}</span>
//                   <div className="nutnd">
//                     <button onClick={handleLogout} className="btn-logout">Đăng xuất</button>
//                   </div>
//                 </div>
//               ) : (
//                 <a href="/home/dangnhap"><i className="bx bxs-user dn"></i></a>
//               )}
//             </li>

//             <li className="lich">
//               <a href="/giohang"><i className="bx bxs-cart gh">
//               </i>
//                 <span className="cart-badge">0</span>
//               </a>
//             </li>
//           </ul>
//         </div>
//         <ul className="ulmenu">
//           <li><a href="/home"><b>Trang chủ</b></a></li>
//           <li><a href="#"><b>Quạt</b></a></li>
//           <li><a href="/home/hinhanh"><b>Hình ảnh</b></a></li>
//           <li><a href="/home/lienhe"><b>Liên hệ</b></a></li>
//         </ul>
//       </div>

//       {children}

//       <div className="divlogo">
//         <div className="divlg">
//           <img src="/img/anhhieulogo.jpg" alt="" />
//           <img src="/img/anhhieulogo1.jpg" alt="" />
//           <img src="/img/anhhieulogo2.jpg" alt="" />
//           <img src="/img/anhhieulogo3.jpg" alt="" />
//         </div>
//       </div>

//       <div className="divcs">
//         <div className="divcs1">
//           <div>
//             <b>KHÁCH HÀNG CẦN BIẾT</b>
//             <div>Giỏ hàng</div>
//             <div>Liên hệ</div>
//             <div>Hướng dẫn mua hàng</div>
//             <div>Chính sách bảo mật</div>
//             <div>Chính sách đổi trả</div>
//           </div>
//           <div>
//             <b>ĐOÀN VI NGUYÊN CAM KẾT</b>
//             <div>- 100% Hàng Chính Hãng</div>
//             <div>- Hoàn Tiền 300% Nếu Hàng Giả</div>
//             <div>- Hơn 15 Năm Kinh Nghiệm</div>
//             <div><b>CÔNG TY TNHH TM-DV ĐOÀN VI NGUYÊN</b></div>
//             <div>MST: 0310743936</div>
//             <img src="/img/anhcs.png" alt="" />
//           </div>
//           <div>
//             <b>CÁCH MUA HÀNG</b>
//             <div><b>- Gọi đặt hàng</b></div>
//             <div>(Thứ 2 - CN / 8h - 19h)</div>
//             <div>Ngoài giờ: 0901192212</div>
//             <div><b>- Đặt hàng online 24/7</b></div>
//           </div>
//         </div>
//       </div>
//       <div className="divlh">
//         <div>
//           <a href="#">
//             <img src="/img/logozalo.webp" alt="" />
//           </a>
//         </div>
//         <br />
//         <div>
//           <a href="#">
//             <img src="/img/logodt1.jpg" alt="" />
//           </a>
//         </div>
//       </div>
//     </>
//   );
// }

"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userName, setUserName] = useState<string | null>(null);

  const checkUser = () => {
    const role = localStorage.getItem("user_role");
    const name = localStorage.getItem("user_name");

    // Chỉ hiện tên nếu thực sự có dữ liệu người dùng (role === "user")
    if (name && role === "user") {
      setUserName(name);
    } else {
      setUserName(null);
    }
  };

  useEffect(() => {
    checkUser();
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUserName(null);
    window.location.href = "/home/dangnhap";
  };

  return (
    <>
      <link rel="stylesheet" href="/css/TrangChu.css" />
      <link rel="stylesheet" href="/free/fonts/basic/boxicons.min.css" />

      <div className="divdc">
        <div className="divtc">
          <ul className="ulth">
            <li className="lict">
              <a href="/home">
                <img className="imglogo" src="/img/logo-quat.png" alt="" />
              </a>
            </li>
            <li className="litk">
              <div className="divntk">
                <input type="text" placeholder="Bạn tìm gì" />
                <i className="bx bx-search ntk"></i>
              </div>
            </li>
            <li className="lich">
              <i className="bx bxs-phone dt"></i> (028) 62 83 9999/0901192212
            </li>

            <li className="lich">
              {userName ? (
                /* Bọc tất cả vào icon-nd để CSS hover hoạt động chính xác */
                <div
                  className="icon-nd"
                  style={{
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                  }}
                >
                  <i className="bx bxs-user-circle dn"></i>
                  <span className="tennd" style={{ fontWeight: "bold" }}>
                    {userName}
                  </span>

                  {/* Khối này sẽ hiện ra khi bạn di chuột (hover) vào .icon-nd */}
                  <div className="nutnd">
                    <button onClick={handleLogout} className="btn-logout">
                      Đăng xuất
                    </button>
                  </div>
                </div>
              ) : (
                <a href="/home/dangnhap">
                  <i className="bx bxs-user dn"></i>
                </a>
              )}
            </li>

            <li className="lich">
              <a href="/home/giohang">
                <i className="bx bxs-cart gh"></i>
                <span className="cart-badge">0</span>
              </a>
            </li>
          </ul>
        </div>
        <ul className="ulmenu">
          <li>
            <a href="/home">
              <b>Trang chủ</b>
            </a>
          </li>
          <li>
            <a href="#">
              <b>Quạt</b>
            </a>
          </li>
          <li>
            <a href="/home/hinhanh">
              <b>Hình ảnh</b>
            </a>
          </li>
          <li>
            <a href="/home/lienhe">
              <b>Liên hệ</b>
            </a>
          </li>
        </ul>
      </div>

      {children}

      <div className="divlogo">
        <div className="divlg">
          <img src="/img/anhhieulogo.jpg" alt="" />
          <img src="/img/anhhieulogo1.jpg" alt="" />
          <img src="/img/anhhieulogo2.jpg" alt="" />
          <img src="/img/anhhieulogo3.jpg" alt="" />
        </div>
      </div>

      <div className="divcs">
        <div className="divcs1">
          <div>
            <b>KHÁCH HÀNG CẦN BIẾT</b>
            <div>Giỏ hàng</div>
            <div>Liên hệ</div>
            <div>Hướng dẫn mua hàng</div>
            <div>Chính sách bảo mật</div>
            <div>Chính sách đổi trả</div>
          </div>
          <div>
            <b>ĐOÀN VI NGUYÊN CAM KẾT</b>
            <div>- 100% Hàng Chính Hãng</div>
            <div>- Hoàn Tiền 300% Nếu Hàng Giả</div>
            <div>- Hơn 15 Năm Kinh Nghiệm</div>
            <div>
              <b>CÔNG TY TNHH TM-DV ĐOÀN VI NGUYÊN</b>
            </div>
            <div>MST: 0310743936</div>
            <img src="/img/anhcs.png" alt="" />
          </div>
          <div>
            <b>CÁCH MUA HÀNG</b>
            <div>
              <b>- Gọi đặt hàng</b>
            </div>
            <div>(Thứ 2 - CN / 8h - 19h)</div>
            <div>Ngoài giờ: 0901192212</div>
            <div>
              <b>- Đặt hàng online 24/7</b>
            </div>
          </div>
        </div>
      </div>
      <div className="divlh">
        <div>
          <a href="#">
            <img src="/img/logozalo.webp" alt="" />
          </a>
        </div>
        <br />
        <div>
          <a href="#">
            <img src="/img/logodt1.jpg" alt="" />
          </a>
        </div>
      </div>
    </>
  );
}

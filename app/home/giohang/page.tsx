"use client";

import { useEffect, useState } from "react";

export default function GioHangPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // ✅ FIX URL
  const API = "http://localhost:3001/api/cart";

  const loadCart = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (!token) {
        setCart([]);
        return;
      }

      const res = await fetch(API, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem("token");
        }
        setCart([]);
        return;
      }

      const data = await res.json();
      setCart(data || []);
    } catch (err) {
      console.error("❌ Lỗi load cart:", err);
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCart();
  }, []);

  // ✅ FIX SoLuong
  useEffect(() => {
    const totalPrice = cart.reduce((sum, item) => {
      return sum + Number(item.DonGia) * item.SoLuong;
    }, 0);
    setTotal(totalPrice);
  }, [cart]);

  // ➕ TĂNG
  const increase = async (item: any) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await fetch(`${API}/${item.MaQ}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity: item.SoLuong + 1 }),
    });

    loadCart();
  };

  // ➖ GIẢM
  const decrease = async (item: any) => {
    if (item.SoLuong <= 1) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    await fetch(`${API}/${item.MaQ}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ quantity: item.SoLuong - 1 }),
    });

    loadCart();
  };

  // ❌ XÓA
  const removeItem = async (item: any) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    await fetch(`${API}/${item.MaQ}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    loadCart();
  };

  if (loading) return <p>Đang tải giỏ hàng...</p>;

  return (
    <>
      <link rel="stylesheet" href="/css/GioHang.css" />

      <div className="divghn">
        <div className="divgh">
          <h2>Giỏ hàng của bạn</h2>
        </div>

        <div className="divitems">
          {cart.length === 0 ? (
            <p>Giỏ hàng trống hoặc chưa đăng nhập</p>
          ) : (
            cart.map((item) => (
              <div key={item.MaQ} className="cart-item">
                <img
                  src={`http://localhost:3001/uploads/${item.HinhAnh}`}
                  width={80}
                />

                <div>
                  <h4>{item.TenQ}</h4>
                  <p>{Number(item.DonGia).toLocaleString()}đ</p>
                </div>

                <div>
                  <button onClick={() => decrease(item)}>-</button>
                  <span>{item.SoLuong}</span>
                  <button onClick={() => increase(item)}>+</button>
                </div>

                <button onClick={() => removeItem(item)}>Xóa</button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && <h3>Tổng tiền: {total.toLocaleString()}đ</h3>}
      </div>
    </>
  );
}

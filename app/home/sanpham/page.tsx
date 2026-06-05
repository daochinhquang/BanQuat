"use client";

import { useSearchParams } from "next/navigation";

export default function ProductDetail() {
  const searchParams = useSearchParams();

  // Lấy dữ liệu từ URL
  const name = searchParams.get("name");
  const price = searchParams.get("price");
  const image = searchParams.get("image");
  const mota = searchParams.get("mota"); // Nhận mô tả từ URL

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const index = cart.findIndex((item: any) => item.name === name);

    if (index !== -1) {
      cart[index].quantity += 1;
    } else {
      cart.push({
        name,
        price,
        image,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Đã thêm vào giỏ hàng!");
  };

  return (
    <>
      <div className="divcachsp"></div>
      <link rel="stylesheet" href="/css/SanPham.css" />

      <div id="product-detail" className="divsptq">
        <img
          id="product-image"
          className="imgsp"
          src={image || ""}
          alt={name || ""}
        />

        <div className="divttsp">
          <h3 id="product-name">{name}</h3>
          <p className="product-price">
            Giá:{" "}
            <b id="product-price">
              {price ? Number(price).toLocaleString() : 0}đ
            </b>
          </p>

          {/* Hiển thị phần mô tả sản phẩm */}
          <div className="product-description">
            <p id="product-mota">
              {mota && mota !== "undefined" ? mota : "Đang cập nhật..."}
            </p>
          </div>

          <button id="add-to-cart" className="divtgh" onClick={addToCart}>
            <i className="bx bxs-cart logogh" />
            <span className="cgh">Thêm giỏ hàng</span>
          </button>
        </div>
      </div>
    </>
  );
}

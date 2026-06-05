// ================================
// CLICK VÀO SẢN PHẨM → CHUYỂN TRANG
// ================================
console.log("JS ĐANG CHẠY");
document.addEventListener("DOMContentLoaded", function () {
  const products = document.querySelectorAll(".product-item");

  products.forEach((item) => {
    item.addEventListener("click", () => {
      const name = item.getAttribute("data-name");
      const price = item.getAttribute("data-price");
      const image = item.getAttribute("data-image");
      const mota = item.getAttribute("data-mota");

      // 🔥 Xử lý giá (bỏ dấu chấm và ₫)
      const cleanPrice = price.replace(/\./g, "").replace("₫", "");

      // 🔥 chuyển sang trang chi tiết
      window.location.href = `/home/sanpham?name=${encodeURIComponent(name)}&price=${cleanPrice}&image=${encodeURIComponent(image)}&mota=${encodeURIComponent(mota)}`;
    });
  });
});

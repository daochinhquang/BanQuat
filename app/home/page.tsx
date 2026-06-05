"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Page() {
    const [products, setProducts] = useState<any[]>([]);
    const router = useRouter();

    const loadProducts = async () => {
        try {
            // Gọi API không cần token để lấy danh sách sản phẩm
            const res = await fetch(`http://localhost:3001/api/quat?t=${Date.now()}`, {
                cache: 'no-store'
            });
            if (res.ok) {
                const data = await res.json();
                setProducts([...data].reverse());
            }
        } catch (error) {
            console.error("Lỗi kết nối API:", error);
        }
    };

    useEffect(() => {
        loadProducts();
        const timer = setInterval(loadProducts, 2000);
        return () => clearInterval(timer);
    }, []);

    const handleProductClick = (p: any) => {
        const imagePath = p.HinhAnh?.includes('-')
            ? `http://localhost:3001/uploads/${p.HinhAnh}`
            : `/img/${p.HinhAnh}`;

        const url = `/home/sanpham?name=${encodeURIComponent(p.TenQ)}&price=${p.DonGia}&image=${encodeURIComponent(imagePath)}&mota=${encodeURIComponent(p.MoTa || "")}`;
        router.push(url);
    };

    return (
        <>
            <link rel="stylesheet" href="/css/TrangChu.css" />
            <div className="divanhqc">
                <img className="anhqc" src="/img/anhqc.png" alt="Banner" />
            </div>

            <div className="divch">
                <h3><b>SẢN PHẨM MỚI NHẤT</b></h3>
                <div className="divg">
                    {products.map((p) => (
                        <div
                            key={p.MaQ}
                            className="product-item"
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleProductClick(p)}
                        >
                            <div className="img-container">
                                <img
                                    src={p.HinhAnh?.includes('-')
                                        ? `http://localhost:3001/uploads/${p.HinhAnh}`
                                        : `/img/${p.HinhAnh}`}
                                    alt={p.TenQ}
                                />
                            </div>
                            <p>{p.TenQ}</p>
                            <b>{p.DonGia?.toLocaleString()}₫</b>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
import React, { useEffect, useState } from "react";

interface Product {
  id: number;
  product_name: string;
  image: string;
  price: number;
  quantity: number;
  created_at: string;
}

const Bai1: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  // gọi API khi component được mount
  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h2>Bài 1 - Danh sách sản phẩm</h2>
      {products.length === 0 ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <ul>
          {products.map((p) => (
            <li key={p.id}>
              <img src={p.image} alt={p.product_name} width={60} />{" "}
              <strong>{p.product_name}</strong> - {p.price}đ - SL: {p.quantity}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Bai1;

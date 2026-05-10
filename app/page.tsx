"use client";

import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const initialProducts = [
    {
      id: 1,
      name: "Coca Cola",
      stock: 48,
      importPrice: 8167,
      sellPrice: 12000,
    },
    {
      id: 2,
      name: "Sprite",
      stock: 24,
      importPrice: 5917,
      sellPrice: 12000,
    },
    {
      id: 3,
      name: "Fanta",
      stock: 24,
      importPrice: 5917,
      sellPrice: 12000,
    },
    {
      id: 4,
      name: "Nước Suối",
      stock: 144,
      importPrice: 3500,
      sellPrice: 5000,
    },
  ];

  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState<any[]>([]);
  const [selected, setSelected] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    const savedSales = localStorage.getItem("sales");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }

    if (savedSales) {
      setSales(JSON.parse(savedSales));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("sales", JSON.stringify(sales));
  }, [sales]);

  const revenue = useMemo(() => {
    return sales.reduce((a, b) => a + b.total, 0);
  }, [sales]);

  const profit = useMemo(() => {
    return sales.reduce((a, b) => a + b.profit, 0);
  }, [sales]);

  const sell = () => {
    const product = products.find((p) => p.id == Number(selected));

    if (!product) return;

    if (product.stock < qty) {
      alert("Không đủ hàng");
      return;
    }

    const updated = products.map((p) =>
      p.id == Number(selected)
        ? {
            ...p,
            stock: p.stock - qty,
          }
        : p
    );

    setProducts(updated);

    const total = qty * product.sellPrice;
    const loiNhuan = qty * (product.sellPrice - product.importPrice);

    setSales([
      {
        id: Date.now(),
        name: product.name,
        qty,
        total,
        profit: loiNhuan,
      },
      ...sales,
    ]);

    setQty(1);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1 style={{ fontSize: 32, fontWeight: "bold" }}>
        Quản Lý Bán Nước
      </h1>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div
          style={{
            background: "#eee",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h3>Doanh Thu</h3>
          <h2>{revenue.toLocaleString()}đ</h2>
        </div>

        <div
          style={{
            background: "#eee",
            padding: 20,
            borderRadius: 10,
          }}
        >
          <h3>Lợi Nhuận</h3>
          <h2>{Math.round(profit).toLocaleString()}đ</h2>
        </div>
      </div>

      <div style={{ marginTop: 30 }}>
        <h2>Bán Hàng</h2>

        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          style={{
            width: "100%",
            height: 50,
            marginTop: 10,
          }}
        >
          <option value="">Chọn sản phẩm</option>

          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          style={{
            width: "100%",
            height: 50,
            marginTop: 10,
          }}
        />

        <button
          onClick={sell}
          style={{
            width: "100%",
            height: 50,
            marginTop: 10,
            background: "black",
            color: "white",
            border: "none",
          }}
        >
          Bán
        </button>
      </div>

      <div style={{ marginTop: 30 }}>
        <h2>Tồn Kho</h2>

        {products.map((p) => (
          <div
            key={p.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: 10,
              borderBottom: "1px solid #ddd",
            }}
          >
            <div>
              {p.name} - {p.sellPrice.toLocaleString()}đ
            </div>

            <div>{p.stock}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
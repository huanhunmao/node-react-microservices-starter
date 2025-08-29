import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import { Button } from "@starter/ui";

export default function ProductApp() {
  return (
    <div style={{ border: "1px dashed #e5e7eb", padding: 16 }}>
      <h2>Product 微应用（Remote）</h2>
      <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
        <Link to="">列表</Link>
        <Link to="detail/1">详情</Link>
      </div>
      <Routes>
        <Route path="/" element={<List />} />
        <Route path="detail/:id" element={<Detail />} />
      </Routes>

      <div style={{ marginTop: 12 }}>
        <Button onClick={() => alert("来自 Product 微应用的按钮")}>微应用按钮</Button>
      </div>
    </div>
  );
}

function List() {
  return <div>这里是商品列表（演示组件）。</div>;
}

function Detail() {
  return <div>这里是商品详情（演示组件）。</div>;
}

import React, { Suspense, useEffect, useState } from "react";
import { Link, Route, Routes } from "react-router-dom";
import { Button } from "@starter/ui";

const ProductApp = React.lazy(() => import("product/App"));

export default function App() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/product/list")
      .then((r) => r.json())
      .then((res) => setProducts(res.data ?? []))
      .catch(() => setProducts([]));
  }, []);

  return (
    <div style={{ fontFamily: "ui-sans-serif, system-ui", padding: 24 }}>
      <h1>Shell / Host</h1>
      <p>这是 React Host 应用，负责路由与远程微应用装配。</p>

      <div style={{ display: "flex", gap: 12, margin: "12px 0" }}>
        <Link to="/">首页</Link>
        <Link to="/product">Product 微应用</Link>
      </div>

      <div style={{ margin: "12px 0" }}>
        <h3>通过 Gateway/BFF 获取到的商品（示例）</h3>
        <ul>
          {products.map((p) => (
            <li key={p.id}>{p.name} - ￥{p.price}</li>
          ))}
        </ul>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/product/*"
          element={
            <Suspense fallback={<div>加载 Product 微应用中...</div>}>
              <ProductApp />
            </Suspense>
          }
        />
      </Routes>

      <div style={{ marginTop: 24 }}>
        <Button onClick={() => alert("来自 @starter/ui 的共享按钮")}>共享 UI 按钮</Button>
      </div>
    </div>
  );
}

function Home() {
  return <div>欢迎来到首页。点击上方“Product 微应用”试试远程组件加载。</div>;
}

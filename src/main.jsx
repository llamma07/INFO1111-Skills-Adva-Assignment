import React from "react";
import { createClient } from "@supabase/supabase-js";
import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";


const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    supabase.from("product_data").select("*").then(({ data }) => setProducts(data || []));
  }, []);

  const total = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div>
      <h1>Products</h1>
      <table border="1">
        <thead><tr><th>ID</th><th>Name</th><th>Quantity</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}><td>{p.id}</td><td>{p.product_name}</td><td>{p.quantity}</td></tr>
          ))}
        </tbody>
      </table>
      <p>Total quantity (SUM): {total}</p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
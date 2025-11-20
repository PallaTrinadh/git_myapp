import { useState } from "react";
import api from "../api/api";

export default function CreateOrder() {
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState("");
  const [response, setResponse] = useState(null);

  const createOrder = async () => {
    try {
      const res = await api.post("/orders", {
        items: [{ product_id: productId, quantity: Number(qty) }]
      });
      setResponse(res.data);
    } catch (err) {
      setResponse({ error: err.response.data.detail });
    }
  };

  return (
    <div>
      <h2>Create Order</h2>

      <input placeholder="Product ID" value={productId}
             onChange={e => setProductId(e.target.value)} />

      <input placeholder="Quantity" value={qty}
             onChange={e => setQty(e.target.value)} />

      <button onClick={createOrder}>Submit Order</button>

      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
}

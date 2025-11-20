import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  const loadData = async () => {
    const res = await api.get(`/orders/${id}`);
    setOrder(res.data);
  };

  const cancelOrder = async () => {
    const res = await api.post(`/orders/${id}/cancel`);
    setOrder(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  if (!order) return <p>Loading...</p>;

  return (
    <div>
      <h2>Order #{id}</h2>
      <p>Status: {order.status}</p>

      <h3>Items</h3>
      <ul>
        {order.items?.map(i => (
          <li key={i.id}>
            Product {i.product_id} — Qty {i.quantity}
          </li>
        ))}
      </ul>

      {order.status === "SUCCESS" && (
        <button onClick={cancelOrder}>Cancel Order</button>
      )}
    </div>
  );
}

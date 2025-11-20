import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/api";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    const res = await api.get("/orders");
    setOrders(res.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>Orders List</h2>

      <table border="1" cellPadding={10}>
        <thead>
          <tr>
            <th>ID</th><th>Status</th><th>Total</th><th>Details</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id}>
              <td>{o.id}</td>
              <td>{o.status}</td>
              <td>{o.total_amount}</td>
              <td>
                <Link to={`/orders/${o.id}`}>View</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

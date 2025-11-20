import { useEffect, useState } from "react";
import api from "../api/api";
import DataTable from "react-data-table-component";

export default function OrdersByStatus() {
  const [status, setStatus] = useState("SUCCESS");
  const [orders, setOrders] = useState([]);

const loadOrders = async (selectedStatus) => {
  const res = await api.get(`/orders?status=${selectedStatus}`);
  setOrders(res.data);
};


  useEffect(() => {
    loadOrders(status);
  }, [status]);

  const columns = [
    { name: "Order ID", selector: row => row.id, sortable: true },
    { name: "Status", selector: row => row.status, sortable: true },
    { name: "Total Amount", selector: row => row.total_amount },
    {
      name: "Action",
      cell: row => (
        <a
          href={`/orders/${row.id}`}
          className="text-blue-600 underline"
        >
          View
        </a>
      )
    }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Filter Orders By Status</h2>

      {/* STATUS DROPDOWN */}
      <div className="mb-4">
        <label className="mr-2 font-semibold">Select Status:</label>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="SUCCESS">SUCCESS</option>
          <option value="FAILED">FAILED</option>
          <option value="PENDING">PENDING</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      {/* DATA TABLE */}
      <DataTable
        columns={columns}
        data={orders}
        pagination
        highlightOnHover
        striped
        className="shadow-lg rounded border"
      />
    </div>
  );
}

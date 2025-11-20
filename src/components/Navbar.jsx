import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "10px", background: "#eee" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/products">Products</Link> |{" "}
      <Link to="/orders">Orders</Link> |{" "}
      <Link to="/create-order">Create Order</Link>
<li>
  <Link className="hover:underline" to="/orders/status">
    Filter Orders
  </Link>
</li>
    </nav>
  );
}




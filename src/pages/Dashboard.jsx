import { useData } from "../context/DataContext";

export default function Dashboard() {
  const { users, products, orders } = useData();
  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
      <p className="mt-2 text-slate-600">
        Users: {users.length} | Products: {products.length} | Orders:{" "}
        {orders.length}
      </p>
    </div>
  );
}

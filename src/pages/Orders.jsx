import { useState } from "react";
import { Search } from "lucide-react";
import { useData } from "../context/DataContext";
import usePageLoader from "../hooks/usePageLoader";
import { ORDER_STATUSES } from "../data/mockData";
import { formatCurrency, formatDate } from "../utils/formatters";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import EmptyState from "../components/ui/EmptyState";
import Loader from "../components/ui/Loader";

const statusColor = {
  Pending: "amber",
  Processing: "blue",
  Completed: "green",
  Cancelled: "red",
};

export default function Orders() {
  const { orders, updateOrderStatus } = useData();
  const loading = usePageLoader();

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Count of orders per status, shown on the filter tabs
  const counts = ORDER_STATUSES.reduce(
    (acc, s) => ({ ...acc, [s]: orders.filter((o) => o.status === s).length }),
    {},
  );

  // Derived data: filter first, then sort a copy
  const filteredOrders = orders
    .filter((o) => {
      const q = search.trim().toLowerCase();
      const matchSearch =
        o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || o.status === statusFilter;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
      if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
      if (sortBy === "high") return b.amount - a.amount;
      return a.amount - b.amount; // "low"
    });

  const hasFilters = search !== "" || statusFilter !== "all";

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
  };

  if (loading) return <Loader />;

  const tabs = ["all", ...ORDER_STATUSES];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Orders</h2>
        <p className="text-sm text-slate-500">
          Showing {filteredOrders.length} of {orders.length} orders
        </p>
      </div>

      {/* Status filter tabs */}
      <div className="mb-4 flex flex-wrap gap-2">
        {tabs.map((s) => {
          const active = statusFilter === s;
          const count = s === "all" ? orders.length : counts[s];
          return (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                active
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {s === "all" ? "All" : s} ({count})
            </button>
          );
        })}
      </div>

      {/* Search + sort */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order ID or customer"
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="high">Amount: high to low</option>
          <option value="low">Amount: low to high</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-slate-200 bg-white">
        {filteredOrders.length === 0 ? (
          <EmptyState
            title="No orders found"
            message="No order matches your search or filter."
            action={
              hasFilters && (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              )
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-180 text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Order ID</th>
                  <th className="px-4 py-3">Customer</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Amount</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Change status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-800">
                      {o.id}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{o.customer}</td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatDate(o.date)}
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {formatCurrency(o.amount)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge color={statusColor[o.status]}>{o.status}</Badge>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={(e) =>
                          updateOrderStatus(o.id, e.target.value)
                        }
                        aria-label={`Change status of ${o.id}`}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

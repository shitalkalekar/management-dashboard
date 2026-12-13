import { useState } from "react";
import {
  Users as UsersIcon,
  ShoppingCart,
  IndianRupee,
  Clock,
  RotateCcw,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useData } from "../context/DataContext";
import usePageLoader from "../hooks/usePageLoader";
import { ORDER_STATUSES } from "../data/mockData";
import { formatCurrency, formatDate, formatTimeAgo } from "../utils/formatters";
import StatCard from "../components/ui/StatCard";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import ConfirmDialog from "../components/ui/ConfirmDialog";
import EmptyState from "../components/ui/EmptyState";
import Loader from "../components/ui/Loader";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const STATUS_COLORS = {
  Pending: "#f59e0b",
  Processing: "#3b82f6",
  Completed: "#22c55e",
  Cancelled: "#ef4444",
};

const statusBadge = {
  Pending: "amber",
  Processing: "blue",
  Completed: "green",
  Cancelled: "red",
};

export default function Dashboard() {
  const { users, orders, activities, resetData } = useData();
  const loading = usePageLoader();
  const [resetOpen, setResetOpen] = useState(false);

  // ---------- Stats (computed, never hardcoded) ----------
  const totalRevenue = orders
    .filter((o) => o.status === "Completed")
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingTasks = orders.filter((o) => o.status === "Pending").length;

  // ---------- Chart 1: revenue per month (completed orders only) ----------
  const revenueMap = orders
    .filter((o) => o.status === "Completed")
    .reduce((acc, o) => {
      const key = o.date.slice(0, 7); // "2026-07"
      acc[key] = (acc[key] || 0) + o.amount;
      return acc;
    }, {});

  const revenueByMonth = Object.entries(revenueMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, revenue]) => {
      const [year, month] = key.split("-");
      return {
        month: `${MONTHS[Number(month) - 1]} ${year.slice(2)}`,
        revenue,
      };
    });

  // ---------- Chart 2: orders by status ----------
  const statusData = ORDER_STATUSES.map((s) => ({
    name: s,
    value: orders.filter((o) => o.status === s).length,
  })).filter((d) => d.value > 0);

  // ---------- Recent orders (sort a copy) ----------
  const recentOrders = [...orders]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  const handleReset = () => {
    resetData();
    setResetOpen(false);
  };

  if (loading) return <Loader />;

  return (
    <div>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
          <p className="text-sm text-slate-500">
            Overview of your users, orders and revenue
          </p>
        </div>
        <Button variant="secondary" onClick={() => setResetOpen(true)}>
          <RotateCcw size={16} /> Reset data
        </Button>
      </div>

      {/* Stat cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={users.length}
          icon={UsersIcon}
          color="bg-indigo-100 text-indigo-600"
        />
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={ShoppingCart}
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(totalRevenue)}
          icon={IndianRupee}
          color="bg-green-100 text-green-600"
        />
        <StatCard
          title="Pending Tasks"
          value={pendingTasks}
          icon={Clock}
          color="bg-amber-100 text-amber-600"
        />
      </div>

      {/* Charts */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <h3 className="mb-1 font-semibold text-slate-800">
            Revenue by month
          </h3>
          <p className="mb-4 text-xs text-slate-500">Completed orders only</p>
          {revenueByMonth.length === 0 ? (
            <EmptyState
              title="No revenue yet"
              message="Mark an order as Completed to see revenue."
            />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueByMonth}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis
                    tick={{ fontSize: 12 }}
                    tickFormatter={(v) => `₹${v / 1000}k`}
                  />
                  <Tooltip formatter={(v) => formatCurrency(v)} />
                  <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-1 font-semibold text-slate-800">
            Orders by status
          </h3>
          <p className="mb-4 text-xs text-slate-500">All orders</p>
          {statusData.length === 0 ? (
            <EmptyState title="No orders" message="There are no orders yet." />
          ) : (
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={50}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {statusData.map((d) => (
                      <Cell key={d.name} fill={STATUS_COLORS[d.name]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Recent orders + recent activities */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-800">Recent orders</h3>
          {recentOrders.length === 0 ? (
            <EmptyState title="No orders" message="There are no orders yet." />
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentOrders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-800">
                      {o.id} · {o.customer}
                    </p>
                    <p className="text-xs text-slate-500">
                      {formatDate(o.date)} · {formatCurrency(o.amount)}
                    </p>
                  </div>
                  <Badge color={statusBadge[o.status]}>{o.status}</Badge>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 font-semibold text-slate-800">
            Recent activities
          </h3>
          {activities.length === 0 ? (
            <EmptyState
              title="No activity yet"
              message="Add, edit or delete a user or product, or change an order status. It will show up here."
            />
          ) : (
            <ul className="space-y-3">
              {activities.slice(0, 8).map((a) => (
                <li key={a.id} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
                  <div>
                    <p className="text-sm text-slate-700">{a.message}</p>
                    <p className="text-xs text-slate-400">
                      {formatTimeAgo(a.time)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Reset confirmation */}
      <ConfirmDialog
        open={resetOpen}
        title="Reset all data"
        message="This will remove all your changes and restore the original sample users, products and orders."
        confirmLabel="Reset"
        onConfirm={handleReset}
        onCancel={() => setResetOpen(false)}
      />
    </div>
  );
}

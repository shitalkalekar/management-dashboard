export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "bg-indigo-100 text-indigo-600",
}) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-lg ${color}`}
      >
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

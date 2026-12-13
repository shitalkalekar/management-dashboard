import { Inbox } from "lucide-react";

export default function EmptyState({ title, message, action }) {
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <Inbox size={40} className="mb-3 text-slate-300" />
      <h4 className="font-semibold text-slate-700">{title}</h4>
      <p className="mt-1 text-sm text-slate-500">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

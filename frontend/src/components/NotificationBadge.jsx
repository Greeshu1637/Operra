export default function NotificationBadge({ count, color = "indigo" }) {
  if (!count || count === 0) return null;

  const colorClasses = {
    indigo: "bg-indigo-600",
    red: "bg-red-600",
    orange: "bg-orange-600",
    emerald: "bg-emerald-600",
  };

  return (
    <span className={`ml-2 inline-flex h-5 min-w-[20px] items-center justify-center rounded-full ${colorClasses[color] || colorClasses.indigo} px-2 text-xs font-medium text-white`}>
      {count > 99 ? "99+" : count}
    </span>
  );
}

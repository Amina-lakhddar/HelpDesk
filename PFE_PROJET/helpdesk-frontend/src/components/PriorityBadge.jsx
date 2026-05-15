export default function PriorityBadge({ priority }) {
  const config = {
    low: { label: 'Basse', color: 'bg-gray-100 text-gray-600' },
    medium: { label: 'Moyenne', color: 'bg-blue-100 text-blue-600' },
    high: { label: 'Haute', color: 'bg-orange-100 text-orange-600' },
    critical: { label: 'Critique', color: 'bg-red-100 text-red-700' },
  };

  const { label, color } = config[priority] || config.medium;

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${color}`}>
      {label}
    </span>
  );
}
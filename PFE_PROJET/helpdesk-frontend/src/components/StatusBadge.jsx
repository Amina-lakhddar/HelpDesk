export default function StatusBadge({ status }) {
  const config = {
    open: { label: 'Ouvert', color: 'bg-blue-100 text-blue-700' },
    en_cours: { label: 'En cours', color: 'bg-yellow-100 text-yellow-700' },
    resolu: { label: 'Résolu', color: 'bg-green-100 text-green-700' },
    ferme: { label: 'Fermé', color: 'bg-gray-100 text-gray-600' },
  };

  const { label, color } = config[status] || config.open;

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${color}`}>
      {label}
    </span>
  );
}
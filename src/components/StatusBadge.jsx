export default function StatusBadge({ status }) {
  const value = status?.toUpperCase() || 'MENUNGGU DATA';

  let className = 'status-neutral';

  if (value === 'NORMAL') className = 'status-normal';
  if (value === 'WARNING') className = 'status-warning';
  if (value === 'DANGER') className = 'status-danger';

  return (
    <span className={`status-badge ${className}`}>
      <span className="status-dot" />
      {value}
    </span>
  );
}
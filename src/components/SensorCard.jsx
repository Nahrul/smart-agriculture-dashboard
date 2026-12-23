export default function SensorCard({
  title,
  value,
  unit,
  description,
  icon: Icon,
  color,
}) {
  return (
    <div className="sensor-card">
      <div className={`sensor-icon ${color}`}>
        <Icon size={23} />
      </div>

      <p className="sensor-title">{title}</p>

      <div className="sensor-value">
        {value}
        <span>{unit}</span>
      </div>

      <p className="sensor-description">{description}</p>
    </div>
  );
}
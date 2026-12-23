import StatusBadge from './StatusBadge';

function formatTime(value) {
  if (!value) return '--';

  return new Date(value).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function formatValue(value, suffix = '') {
  if (value === null || value === undefined) return '--';

  return `${Number(value).toFixed(1)}${suffix}`;
}

export default function SensorHistory({ data }) {
  return (
    <section className="table-card">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Waktu</th>
              <th>Soil Moisture</th>
              <th>Temperature</th>
              <th>Humidity</th>
              <th>Status</th>
              <th>Pompa</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              [...data].reverse().map((item) => (
                <tr key={item.id}>
                  <td>{formatTime(item.created_at)}</td>
                  <td>{formatValue(item.soil_moisture, '%')}</td>
                  <td>{formatValue(item.temperature, '°C')}</td>
                  <td>{formatValue(item.humidity, '%')}</td>
                  <td>
                    <StatusBadge status={item.status} />
                  </td>
                  <td>
                    {item.pump_simulation ? 'ON' : 'OFF'}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-table">
                  Belum ada data sensor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
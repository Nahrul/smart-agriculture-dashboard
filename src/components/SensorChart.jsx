import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

export default function SensorChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div className="empty-chart">
        <p>Belum ada data sensor.</p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={320}>
      <LineChart
        data={data}
        margin={{
          top: 10,
          right: 15,
          left: -15,
          bottom: 5,
        }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="#E8EEE9"
        />

        <XAxis
          dataKey="time"
          tick={{ fill: '#83918A', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          domain={[0, 100]}
          tick={{ fill: '#83918A', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          unit="%"
        />

        <Tooltip />

        <Legend />

        <Line
          type="monotone"
          dataKey="soil_moisture"
          name="Soil Moisture"
          stroke="#23845A"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
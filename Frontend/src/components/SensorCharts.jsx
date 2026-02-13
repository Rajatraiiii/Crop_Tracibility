import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function SensorCharts({ data }) {
  if (!data?.length) return <p className="text-stone-500 text-sm">No sensor data yet.</p>;

  const chartData = data.map((r) => ({
    time: new Date(r.timestamp).toLocaleTimeString(),
    temp: r.temperature,
    humidity: r.humidity,
    moisture: r.moisture,
  }));

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="temp" stroke="#22c55e" name="Temp (°C)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="humidity" stroke="#3b82f6" name="Humidity (%)" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="moisture" stroke="#f59e0b" name="Moisture (%)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
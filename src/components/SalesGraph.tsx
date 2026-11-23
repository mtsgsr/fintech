import { ISale } from "../context/DataContext";
import {
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type SaleDay = {
  date: string;
  paid: number;
  processing: number;
  failed: number;
};

function transformData(data: ISale[]): SaleDay[] {
  const days = data.reduce((acc: { [key: string]: SaleDay }, item) => {
    const day = item.isoDate;
    if (!acc[day]) {
      acc[day] = {
        date: day,
        paid: 0,
        failed: 0,
        processing: 0,
      };
    }
    acc[day][item.status] += item.amount;
    return acc;
  }, {});

  return Object.values(days)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(day => ({
      ...day,
      date: day.date.substring(5),
    }));
}

const SalesGraph = ({ data }: { data: ISale[] }) => {
  const transformedData = transformData(data);
  return (
    <ResponsiveContainer height={400} width="99%">
      <LineChart data={transformedData}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip
          contentStyle={{
            backgroundColor: "var(--color-5)",
            border: "2px solid var(--color-4)",
            borderRadius: "var(--gap-s)",
          }}
        />
        <Legend />
        <Line type="monotone" dataKey="paid" stroke="#7ee599" strokeWidth={3} />
        <Line
          type="monotone"
          dataKey="processing"
          stroke="#e29b37"
          strokeWidth={3}
        />
        <Line
          type="monotone"
          dataKey="failed"
          stroke="#c92c4b"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default SalesGraph;

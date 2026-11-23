import React from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { usePreferences } from "../context/PreferencesContext";
import { Sale } from "../types/sale";
import { formatShortChartDate } from "../utils/date";
import { formatCompactCurrency, formatCurrency } from "../utils/format";
import EmptyState from "./EmptyState";
import styles from "./SalesGraph.module.css";

interface SaleDay {
  isoDate: string;
  label: string;
  paid: number;
  processing: number;
  failed: number;
}

function aggregateByDay(data: Sale[], locale: string): SaleDay[] {
  const days = data.reduce<Record<string, SaleDay>>((acc, item) => {
    const day = item.isoDate;
    if (!acc[day]) {
      acc[day] = {
        isoDate: day,
        label: formatShortChartDate(day, locale),
        paid: 0,
        processing: 0,
        failed: 0,
      };
    }
    acc[day][item.status] += item.amount;
    return acc;
  }, {});

  return Object.values(days).sort((a, b) => a.isoDate.localeCompare(b.isoDate));
}

interface CustomTooltipProps {
  active?: boolean;
  label?: string;
  payload?: Array<{
    name?: string;
    value?: number;
    color?: string;
  }>;
}

const ChartTooltip = ({ active, label, payload }: CustomTooltipProps) => {
  const { currency, rates } = usePreferences();
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className={styles.tooltip}>
      <div className={styles.tooltipLabel}>{label}</div>
      {payload.map(entry => (
        <div key={entry.name} className={styles.tooltipRow}>
          <span style={{ color: entry.color }}>{entry.name}</span>
          <span className={`${styles.tooltipValue} tabular-nums`}>
            {formatCurrency(entry.value ?? 0, currency, rates)}
          </span>
        </div>
      ))}
    </div>
  );
};

interface SalesGraphProps {
  data: Sale[];
}

const SalesGraph = ({ data }: SalesGraphProps) => {
  const { currency, rates, locale, t } = usePreferences();
  const chartData = React.useMemo(
    () => aggregateByDay(data, locale),
    [data, locale]
  );

  if (chartData.length === 0) {
    return (
      <EmptyState
        title={t.overview.noChartActivityTitle}
        description={t.overview.noChartActivityDesc}
      />
    );
  }

  return (
    <div className={styles.wrapper}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 8, right: 16, left: 4, bottom: 8 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--chart-grid)"
            vertical={false}
          />
          <XAxis
            dataKey="label"
            stroke="var(--chart-axis)"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="var(--chart-axis)"
            tick={{ fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={64}
            tickFormatter={value =>
              formatCompactCurrency(Number(value), currency, rates)
            }
          />
          <Tooltip content={<ChartTooltip />} />
          <Legend />
          <Line
            type="monotone"
            dataKey="paid"
            name={t.status.paid}
            stroke="var(--status-paid)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="processing"
            name={t.status.processing}
            stroke="var(--status-processing)"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="failed"
            name={t.status.failed}
            stroke="var(--status-failed)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesGraph;

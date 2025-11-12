"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from "chart.js";
import { Observation } from "../types/types";
import { useMemo } from "react";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

interface LineChartProps {
  observations: Observation[];
}

export default function LineChart({ observations }: LineChartProps){

  // Due to datetime format used (e.g. 2025-11-12T08:00:00Z), can just sort the strings alphabetically
  const sorted_data = useMemo(() => [...observations].sort((a, b) => a.resultTime.localeCompare(b.resultTime)), [observations]);
  const chart_labels = useMemo(() => sorted_data.map((o) => o.resultTime), [sorted_data]);
  const chart_data = useMemo(() => sorted_data.map((o) => Number(o.result)), [sorted_data]);


  const data = {
    labels: chart_labels, // Y Axis
    datasets: [
      {
        label: "Result",
        data: chart_data, // X Axis
        borderColor: "rgba(234, 26, 54, 1)",
        backgroundColor: "rgba(234, 26, 54, 0.2)",
        tension: 0.3, // smooth line
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        title: { display: true, text: "Date", },
      },
      y: {
        title: { display: true, text: "Result" },
      },
    },
    maintainAspectRatio: false
  };

  return (
    <div className="w-full h-full">
      <Line data={data} options={options} />
    </div>
  );
};

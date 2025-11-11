"use client";

import React, { useMemo } from "react";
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

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

interface LineChartProps {
  observations: Observation[];
}

export default function LineChart({ observations }: LineChartProps){

  // Due to datetime format used (e.g. 2025-11-12T08:00:00Z), can just sort the strings alphabetically
  const sorted_data = [...observations].sort((a, b) => a.resultTime.localeCompare(b.resultTime));
  const chart_labels = sorted_data.map((o) => o.resultTime);
  const chart_data = sorted_data.map((o) => Number(o.result));


  const data = {
    labels: chart_labels, // Y Axis
    datasets: [
      {
        label: "Result",
        data: chart_data, // X Axis
        borderColor: "rgba(75, 192, 192, 1)",
        backgroundColor: "rgba(190, 75, 192, 0.2)",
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

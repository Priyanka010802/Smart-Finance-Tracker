import React from "react";
import { Chart } from "react-google-charts";

export default function PieChart({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const expense = Math.abs(
    transactions.filter((t) => t.type === "expense").reduce((a, b) => a + b.amount, 0)
  );

  const data = [
    ["Type", "Amount"],
    ["Income", income],
    ["Expense", expense],
  ];

  const options = {
    title: "Finance Distribution",
    pieHole: 0.4,
    colors: ["#19d36d", "#f76960"],
    legend: { position: "bottom" },
    animation: { startup: true, duration: 900, easing: "out" },
  };

  return (
    <div data-aos="zoom-in" style={{ margin: "1rem 0" }}>
      <Chart
        chartType="PieChart"
        width="100%"
        height="250px"
        data={data}
        options={options}
      />
    </div>
  );
}

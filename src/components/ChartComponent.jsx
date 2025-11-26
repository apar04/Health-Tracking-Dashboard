import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import "./ChartComponent.css";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

const ChartComponent = ({ title = "Weekly Activity", labels, dataValues }) => {
  const data = {
    labels: labels || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        label: "Health Score",
        data: dataValues || [65, 75, 70, 80, 78, 85, 90],
        tension: 0.4,
        borderWidth: 3,
        pointRadius: 5,
        borderColor: "#2a8cff",
        backgroundColor: "rgba(42, 140, 255, 0.2)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <Line data={data} options={options} />
    </div>
  );
};

export default ChartComponent;

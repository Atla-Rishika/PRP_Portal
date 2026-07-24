import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
} from "chart.js";
import "./PlacementPerformance.css";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const PlacementPerformance = () => {
  const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const values = [38, 62, 48, 88, 70, 100];
  const highlightIndex = 5;

  const data = {
    labels,
    datasets: [
      {
        label: "Placements",
        data: values,
        backgroundColor: values.map((_, i) =>
          i === highlightIndex ? "#7c3aed" : "#e4d9fb"
        ),
        borderRadius: 6,
        maxBarThickness: 42,
        barPercentage: 0.55,
        categoryPercentage: 0.7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: "#1a1a2e",
        padding: 10,
        cornerRadius: 8,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#8a94a6", font: { size: 13 } },
      },
      y: {
        display: false,
        grid: { display: false },
      },
    },
  };

  return (
    <div className="admindash-performanceCard">
      <div className="admindash-performanceHeader">
        <div>
          <h3 className="admindash-performanceTitle">Placement Performance</h3>
          <p className="admindash-performanceSubtitle">
            Monthly placement success trends
          </p>
        </div>
        <div className="admindash-performanceLegend">
          <span className="admindash-legendDot" />
          Placements
        </div>
      </div>
      <div className="admindash-chartWrap">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default PlacementPerformance;

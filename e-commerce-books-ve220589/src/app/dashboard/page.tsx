import Statistics from "../../components/Statistics";
import SalesChart from "../../components/SalesChart";
import "../../styles/dashboard.css";

export default function Dashboard() {
  return (
    <main className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Métricas en tiempo real basadas en el estado global del carrito.</p>
      </div>

      <Statistics />

      <div className="chart-section">
        <h2>Comportamiento de la compra</h2>
        <SalesChart />
      </div>
    </main>
  );
}
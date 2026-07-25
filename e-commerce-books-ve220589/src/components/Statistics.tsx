"use client";

import { useAppSelector } from "../redux/hooks";

export default function Statistics() {
  const cart = useAppSelector((state) => state.cart);

  //Productos totales
  const totalProducts = cart.reduce((acc, item) => acc + item.quantity, 0);

  //Ítems distintos
  const distinctItems = cart.length;

  //Ventas estimadas
  const estimatedSales = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Productos Totales</h3>
        <p>{totalProducts}</p>
      </div>

      <div className="stat-card">
        <h3>Ítems Distintos</h3>
        <p>{distinctItems}</p>
      </div>

      <div className="stat-card">
        <h3>Ventas Estimadas</h3>
        <p>${estimatedSales.toFixed(2)}</p>
      </div>
    </div>
  );
}
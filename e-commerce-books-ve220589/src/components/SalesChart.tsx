"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useAppSelector } from "../redux/hooks";

export default function SalesChart() {
  const cart = useAppSelector((state) => state.cart);

  const chartData = cart.map((item) => ({
    nombre: item.title,       
    cantidad: item.quantity,  
  }));

  if (chartData.length === 0) {
    return (
      <div className="empty-dashboard">
        Aún no hay productos en el carrito para graficar.
      </div>
    );
  }

  return (
    <div style={{ width: "100%", height: "450px" }}>
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis 
            dataKey="nombre" 
            angle={-45} 
            textAnchor="end" 
            height={80} 
            tick={{ fontSize: 12, fill: '#64748b' }} 
          />
          <YAxis allowDecimals={false} />
          <Tooltip 
            cursor={{ fill: '#f1f5f9' }} 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Bar 
            dataKey="cantidad" 
            fill="#f59e0b" 
            radius={[4, 4, 0, 0]} 
            name="Unidades en Carrito" 
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
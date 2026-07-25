"use client";

import { Provider } from "react-redux";
import { store } from "../redux/store";
import Navbar from "../components/Navbar";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <title>e-commerce-books</title>
      </head>
      <body>
        <Provider store={store}>
          <Navbar /> 
          {children}
        </Provider>
      </body>
    </html>
  );
}
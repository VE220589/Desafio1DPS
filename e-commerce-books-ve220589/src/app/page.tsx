"use client"; // Agregamos 'use client' porque usaremos useState

import { useState } from "react";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";

export default function Home() {
  // Estado para controlar el texto del buscador
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <main className="home-container">
      <h1 className="section-title">Catálogo en stock</h1>
      <SearchBar search={searchTerm} setSearch={setSearchTerm} />
      <section>
        <ProductGrid searchTerm={searchTerm} />
      </section>
    </main>
  );
}
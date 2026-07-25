"use client";

import { books } from "../data/books";
import ProductCard from "./ProductCard";
import "../styles/product-grid.css";

// Definimos que este componente recibirá el término de búsqueda
interface ProductGridProps {
  searchTerm: string;
}

export default function ProductGrid({ searchTerm }: ProductGridProps) {
  
  // Filtramos la base de datos en tiempo real. 
  // Si searchTerm está vacío, .includes("") retorna true para todos, mostrando el catálogo completo.
  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-grid">
      {filteredBooks.length > 0 ? (
        filteredBooks.map((book) => (
          <ProductCard key={book.id} product={book} />
        ))
      ) : (
        <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: "3rem", color: "#64748b" }}>
          <h2>No se encontraró nada en el catálogo</h2>
          <p>Intenta buscar con otras palabras.</p>
        </div>
      )}
    </div>
  );
}
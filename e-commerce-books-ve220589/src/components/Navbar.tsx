"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { clearCart } from "../redux/cartSlice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import "../styles/navbar.css";

export default function Navbar() {
  const [showCart, setShowCart] = useState(false);
  const cartRef = useRef<HTMLDivElement>(null); 

  const cart = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  // Efecto para detectar clics fuera del contenedor
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cartRef.current && !cartRef.current.contains(event.target as Node)) {
        setShowCart(false);
      }
    }

    // Agregamos el event listener
    document.addEventListener("mousedown", handleClickOutside);

    // Limpiamos el event listener cuando el componente se desmonta
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-links">
        <Link href="/">Inicio</Link>
        <Link href="/dashboard">Dashboard</Link>
      </div>

      <div className="cart-container" ref={cartRef}>
        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >

          <img src="/carrito.png" alt="Icono de carrito" className="cart-icon-btn" />
          Carrito ({totalItems})
        </button>

        {showCart && (
          <div className="cart-dropdown">
            {cart.length === 0 ? (
              <p className="empty-cart">El carrito está vacío</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="cart-item">
                    <img src={item.image} alt={item.title} className="cart-image" />

                    <div className="cart-info">
                      <p style={{ fontWeight: 600, color: '#1e293b', marginBottom: '6px' }}>
                        {item.title}
                      </p>
                      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        Precio unitario: ${item.price.toFixed(2)}
                      </p>
                      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        Cantidad: {item.quantity}
                      </p>
                      <strong style={{ color: '#0ea5e9', display: 'block', marginTop: '6px' }}>
                        Subtotal: ${(item.price * item.quantity).toFixed(2)}
                      </strong>
                    </div>

                  </div>
                ))}
                <div className="cart-total">
                  <strong>Total: ${total.toFixed(2)}</strong>
                </div>
                <button
                  className="clear-button"
                  onClick={() => dispatch(clearCart())}
                >
                  Vaciar carrito
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
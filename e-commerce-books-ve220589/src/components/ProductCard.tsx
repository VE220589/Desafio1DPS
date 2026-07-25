"use client";

import { Product } from "../types/Product";
import { addToCart } from "../redux/cartSlice";
import { useAppDispatch } from "../redux/hooks";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        
        <div className="product-pricing">
          <span className="current-price">${product.price.toFixed(2)}</span>
        </div>

        <div className="product-actions">
          <button
            className="add-button"
            onClick={() => dispatch(addToCart(product))}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "../types/Product";

// El estado inicial es un arreglo vacío de productos
const initialState: Product[] = [];

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Acción para agregar productos
    addToCart: (state, action: PayloadAction<Product>) => {
      // Acá se busca si el producto ya existe en el carrito
      const existingProduct = state.find(item => item.id === action.payload.id);

      if (existingProduct) {
        // Si existe, entonces se incrementa la cantidad (para evitar la duplicidad)
        existingProduct.quantity += 1;
      } else {
        // Si no existe, pues, lo agregamos al arreglo
        state.push({ ...action.payload });
      }
    },
    // Acción para vaciar el carrito
    clearCart: () => {
      return []; // Retorna el arreglo a su estado vacío
    },
  },
});

export const { addToCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
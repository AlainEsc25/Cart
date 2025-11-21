
import { CartItem } from "./cartItem.js";

export function renderCart(cart, total) {
  const itemsContainer = document.getElementById("cart-items");
  const totalContainer = document.getElementById("cart-total");

  // Renderizar items del carrito
  itemsContainer.innerHTML = cart.map(CartItem).join("");

  // Renderizar total
  totalContainer.innerHTML = `<strong>Total:</strong> $${total.toFixed(2)}`;
}
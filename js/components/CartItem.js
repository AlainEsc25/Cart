
export function CartItem(item) {
  return `
    <div class="cart-item">
      <span>${item.title}</span>

      <div class="controls">
        <button class="minus" data-id="${item.id}" aria-label="Disminuir cantidad">-</button>
        <span>${item.quantity}</span>
        <button class="plus" data-id="${item.id}" aria-label="Aumentar cantidad">+</button>
      </div>

      <span>$${(Number(item.price) * item.quantity).toFixed(2)}</span>
    </div>
  `;
}

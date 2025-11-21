
export let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Guardar en localStorage
export function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Agregar producto
export function addToCart(product) {
  const found = cart.find(item => item.id === product.id);

  if (found) {
    found.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
}

// Aumentar cantidad
export function increase(id) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.quantity++;
  saveCart();
}

// Disminuir cantidad
export function decrease(id) {
  const index = cart.findIndex(i => i.id === id);
  if (index === -1) return;

  cart[index].quantity--;

  if (cart[index].quantity === 0) {
    cart.splice(index, 1); // elimina sin cambiar referencia del array
  }

  saveCart();
}

// Obtener total
export function getTotal() {
  return cart.reduce((acc, item) => 
    acc + item.quantity * Number(item.price)
  , 0);
}

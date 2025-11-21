
// IMPORTACIONES
import { getProducts } from "./api.js";
import { cart, addToCart, increase, decrease, getTotal } from "./cart.js";
import { renderProductList } from "./components/productList.js";
import { renderCart } from "./components/cart.js";

// FUNCIÓN PRINCIPAL DE LA APP
async function init() {
  const loader = document.getElementById("loading");
  const errorBox = document.getElementById("error");

  try {
    // Mostramos carga inicial (pantalla completa)
    loader.classList.remove("hidden");

    // Consumimos la API
    const products = await getProducts();

    // Renderizamos productos
    renderProductList(products);

    // Ocultamos loading
    loader.classList.add("hidden");

    // Renderizamos carrito (por si hay datos previos en localStorage)
    renderCart(cart, getTotal());

    // EVENTOS GLOBALES (delegación)
    document.addEventListener("click", (e) => {
      const id = Number(e.target.dataset.id);

      // Agregar producto al carrito
      if (e.target.classList.contains("add-to-cart")) {
        const product = products.find(p => p.id === id);
        addToCart(product);
        renderCart(cart, getTotal());
      }

      // Aumentar cantidad
      if (e.target.classList.contains("plus")) {
        increase(id);
        renderCart(cart, getTotal());
      }

      // Disminuir cantidad
      if (e.target.classList.contains("minus")) {
        decrease(id);
        renderCart(cart, getTotal());
      }
    });

  } catch (err) {
    console.error(err);

    loader.classList.add("hidden");

    errorBox.classList.remove("hidden");
    errorBox.textContent =
      "Hubo un error al cargar los productos. Intenta nuevamente más tarde.";
  }
}

// EJECUTAR APP
init();

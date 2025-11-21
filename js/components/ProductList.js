
import { ProductCard } from "./productCard.js";

export function renderProductList(products){
    const container = document.getElementById('products');
    container.innerHTML = products.map(ProductCard).join("");
}
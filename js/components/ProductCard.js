
export function ProductCard(product) {
  return `
    <div class="product-card">
      <div class="card-img">
        <img src="${product.image}">
      </div>

      <div class="card-body">
        <p id="price">$${product.price}</p>
        <h3>${product.title}</h3>
        <p id="description">$${product.description}</p>
      </div>

      <div class="card-footer">
        <button class="add-to-cart" data-id="${product.id}">
          Agregar
        </button>
      </div>
    </div>
  `;
}
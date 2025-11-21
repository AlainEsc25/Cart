
export async function getProducts() {
  const url = "https://fakestoreapi.com/products";

  try {
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`Error en API: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    // Validación opcional: asegurar estructura
    if (!Array.isArray(data)) {
      throw new Error("La API no devolvió una lista válida");
    }

    return data;

  } catch (error) {
    console.error("Error en getProducts():", error.message);
    throw error; 
  }
}

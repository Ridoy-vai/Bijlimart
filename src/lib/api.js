const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL_PROD;

export async function fetchProducts() {
  try {
    const res = await fetch(`${API_BASE_URL}/products`, {
      cache: "no-store",
    });
    return await res.json();
  } catch (error) {
    console.log("Error fetching products:", error);
    return [];
  }
}

export async function fetchProductById(id) {
  const res = await fetch(`${API_BASE_URL}/products/${id}`);
  return await res.json();
}

export async function createProduct(doc) {
  const res = await fetch(`${API_BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(doc),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err?.error || "Server error");
  }

  return await res.json();
}

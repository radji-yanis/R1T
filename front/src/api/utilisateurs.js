const BASE_URL = import.meta.env.VITE_API_URL;

export async function getUserById(id) {
  const response = await fetch(`${BASE_URL}/utilisateur/${id}`);

  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }

  return response.json();
}

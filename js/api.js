// URL base de la API, la guardamos aquí para no repetirla en cada función
const API_BASE = "https://dummyjson.com";

// Trae todos los posts
async function getPosts() {
  const response = await fetch(`${API_BASE}/posts`);
  if (!response.ok) throw new Error("Error al obtener posts");
  const data = await response.json();
  return data.posts;
}

// Busca posts por texto usando query params
async function searchPosts(query) {
  const response = await fetch(
    `${API_BASE}/posts/search?q=${encodeURIComponent(query)}`,
  );
  if (!response.ok) throw new Error("Error al buscar");
  const data = await response.json();
  return data.posts;
}

// Crea un post nuevo enviando JSON en el body
async function createPost(title, body, tags) {
  const response = await fetch(`${API_BASE}/posts/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, tags, userId: 1 }),
  });
  if (!response.ok) throw new Error("Error al crear post");
  return await response.json();
}

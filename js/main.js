document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupHomeListeners();
  setupFormListeners();

  // Arranca en idle esperando que el usuario haga algo
  setState({ screen: "home", status: "idle", formStatus: "idle" });
});

// ── Navegación ────────────
function setupNavigation() {
  document.getElementById("btn-home").addEventListener("click", () => {
    setState({ screen: "home" });
  });

  document.getElementById("btn-nuevo").addEventListener("click", () => {
    setState({ screen: "form", formStatus: "idle" });
  });
}

// ── Home ──────────────────────────────────────────────
function setupHomeListeners() {
  document.getElementById("btn-load").addEventListener("click", loadAllPosts);
  document.getElementById("btn-search").addEventListener("click", handleSearch);
  document.getElementById("btn-retry").addEventListener("click", handleRetry);
  document.getElementById("btn-clear").addEventListener("click", handleClear);

  // También buscar presionando Enter
  document.getElementById("search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleSearch();
  });
}

async function loadAllPosts() {
  setState({ status: "loading", lastAction: "load" });
  try {
    const posts = await getPosts();
    const status = posts.length === 0 ? "empty" : "success";
    setState({ status, posts });
  } catch {
    setState({ status: "error" });
  }
}

async function handleSearch() {
  const query = document.getElementById("search-input").value.trim();

  // Si el input está vacío carga todos en vez de buscar nada
  if (query === "") {
    loadAllPosts();
    return;
  }

  setState({ status: "loading", lastAction: "search", lastQuery: query });
  try {
    const posts = await searchPosts(query);
    const status = posts.length === 0 ? "empty" : "success";
    setState({ status, posts });
  } catch {
    setState({ status: "error" });
  }
}

// Repite la última acción que falló
function handleRetry() {
  if (appState.lastAction === "search") {
    handleSearch();
  } else {
    loadAllPosts();
  }
}

function handleClear() {
  document.getElementById("search-input").value = "";
  setState({ status: "idle", posts: [] });
}

// ── Formulario ────────────────────────────────────────
function setupFormListeners() {
  document
    .getElementById("btn-submit")
    .addEventListener("click", handleCreatePost);

  document.getElementById("btn-otro").addEventListener("click", () => {
    clearForm();
    setState({ formStatus: "idle" });
  });

  document
    .getElementById("btn-form-retry")
    .addEventListener("click", handleCreatePost);
}

async function handleCreatePost() {
  const title = document.getElementById("post-title").value.trim();
  const body = document.getElementById("post-body").value.trim();
  const tagsRaw = document.getElementById("post-tags").value.trim();

  if (!title || !body) {
    alert("El título y contenido son obligatorios.");
    return;
  }

  // Convierte "tech, vida, ideas" en ["tech", "vida", "ideas"]
  const tags = tagsRaw
    ? tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t !== "")
    : [];

  setState({ formStatus: "loading" });
  try {
    await createPost(title, body, tags);
    setState({ formStatus: "success" });
  } catch {
    setState({ formStatus: "error" });
  }
}

function clearForm() {
  document.getElementById("post-title").value = "";
  document.getElementById("post-body").value = "";
  document.getElementById("post-tags").value = "";
}

function renderApp() {
  showScreen(appState.screen);

  if (appState.screen === "home") {
    renderHomeState();
  } else {
    renderFormState();
  }
}

// Muestra la vista correcta y oculta la otra
function showScreen(screen) {
  const viewHome = document.getElementById("view-home");
  const viewForm = document.getElementById("view-form");

  if (screen === "home") {
    viewHome.classList.remove("hidden");
    viewForm.classList.add("hidden");
  } else {
    viewHome.classList.add("hidden");
    viewForm.classList.remove("hidden");
  }
}

// Muestra solo el contenedor del estado actual en home
function renderHomeState() {
  const states = ["idle", "loading", "success", "empty", "error"];

  states.forEach((s) => {
    const el = document.getElementById(`state-${s}`);
    el.classList.toggle("hidden", s !== appState.status);
  });

  if (appState.status === "success") {
    renderPostsGrid(appState.posts);
  }
}

// Dibuja las cards de los posts en el grid
function renderPostsGrid(posts) {
  const grid = document.getElementById("posts-grid");
  grid.innerHTML = "";
  posts.forEach((post) => grid.appendChild(buildPostCard(post)));
}

// Construye y devuelve una card de post
function buildPostCard(post) {
  const card = document.createElement("article");
  card.className = "post-card";

  const title = document.createElement("h3");
  title.textContent = post.title;

  const body = document.createElement("p");
  // Si el texto es muy largo lo recorta para que la card no explote
  const MAX = 100;
  body.textContent =
    post.body.length > MAX ? post.body.slice(0, MAX) + "…" : post.body;

  const tagsContainer = document.createElement("div");
  tagsContainer.className = "post-tags";
  (post.tags || []).forEach((tag) => {
    const span = document.createElement("span");
    span.className = "tag";
    span.textContent = `#${tag}`;
    tagsContainer.appendChild(span);
  });

  card.appendChild(title);
  card.appendChild(body);
  card.appendChild(tagsContainer);
  return card;
}

// Muestra solo el contenedor del estado actual en el formulario
function renderFormState() {
  const states = ["idle", "loading", "success", "error"];

  states.forEach((s) => {
    const el = document.getElementById(`form-${s}`);
    el.classList.toggle("hidden", s !== appState.formStatus);
  });
}

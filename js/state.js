// Estado global - aquí vive toda la info de qué está pasando en la app
const appState = {
  screen: "home",
  status: "idle",
  formStatus: "idle",
  posts: [],
  lastAction: "load",
  lastQuery: "",
};

// Actualiza solo los campos que cambiaron y redibuja la pantalla
function setState(partial) {
  Object.assign(appState, partial);
  renderApp();
}

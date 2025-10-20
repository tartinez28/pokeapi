// Este script maneja la navegación principal entre las páginas
document.addEventListener("DOMContentLoaded", async () => {
  console.log("PokéAPI lista 🚀");

  // Cargar la lista de pokemones al inicio
  await General();

  // Cargar pantalla principal
  Home();
});
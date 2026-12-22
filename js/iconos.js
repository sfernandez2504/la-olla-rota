/*
 * ÍCONOS DE INGREDIENTES
 * ----------------------
 * Para usarlos, escribe las claves separadas por comas en la columna "ingredientes"
 * de la hoja de Google (o en js/carta.js), por ejemplo:  pescado, limon, aji, cebolla
 *
 * Claves disponibles:
 *   pescado, mariscos, res, pollo, cerdo, limon, aji, cebolla, tomate, papa, camote, choclo,
 *   arroz, verduras, fideos
 *
 * Para agregar un ícono nuevo, copia una línea, cambia la clave, el nombre y el dibujo (SVG de 24 x 24).
 */
window.INGREDIENTES = {
  pescado:  { nombre: "Pescado",  svg: '<path d="M2.5 12c3-4.5 8.5-6 13.5-2.6L21 6v12l-5-3.4C11 18 5.5 16.5 2.5 12z"/><circle cx="7" cy="11.2" r=".9" fill="currentColor" stroke="none"/>' },
  mariscos: { nombre: "Mariscos", svg: '<path d="M16 4c-5.5 0-10 3.5-10 8.5C6 16 8.3 19 12 19c2.3 0 3.5-1.3 3.5-2.8 0-1.6-1.3-2.7-3-2.7"/><path d="M9.5 8.5l2.5 3M13 6.5l1.5 3.5M7 12h3.5"/><path d="M16 4c2 0 4-.5 5-2.5M16 4c1.5 1 2.5 2.5 2.5 4.5"/>' },
  res:      { nombre: "Res", svg: '<path d="M5 9c1-3.5 4.5-5 8-5 4.5 0 7 3 7 6.5 0 5-4 9.5-9.5 9.5C6.5 20 4 17.5 4 14.5c0-2 .3-3.8 1-5.5z"/><circle cx="15" cy="9.5" r="2.2"/><path d="M7.5 12.5l2.5 1.2M8.5 16.5l3.2.4M13 14.5l2.2-.6"/>' },
  pollo:    { nombre: "Pollo", svg: '<path d="M15 3a6 6 0 0 0-6 6c0 1.4.4 2.6 1 3.5L6.6 15.9a2 2 0 1 0-1 2.5 2 2 0 1 0 2.5-1L11.5 14c.9.6 2.1 1 3.5 1a6 6 0 0 0 0-12z"/>' },
  limon:    { nombre: "Limón", svg: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.3"/><path d="M12 5.7v12.6M5.7 12h12.6M7.5 7.5l9 9M16.5 7.5l-9 9"/>' },
  aji:      { nombre: "Ají", svg: '<path d="M5.2 19.3c7.2 1 12.3-4 13.3-11 .1-1.6-2-1.7-2.4-.1-1.3 5-5 8.6-10.6 9.6-1.4.3-1.5 1.3-.3 1.5z"/><path d="M17.2 7.3c0-2 .9-3.3 3-3.5"/>' },
  cebolla:  { nombre: "Cebolla", svg: '<path d="M12 3c0 3-6 5-6 11a6 6 0 0 0 12 0c0-6-6-8-6-11z"/><path d="M12 8c-2 2-3 4-3 6s1.2 4.5 3 5.5M12 8c2 2 3 4 3 6"/><path d="M10 21.5h4"/>' },
  tomate:   { nombre: "Tomate", svg: '<circle cx="12" cy="13.3" r="7.5"/><path d="M12 5.8V3M12 5.8l-2.6-1.6M12 5.8l2.6-1.6M8.8 7.2c1.8 1 4.6 1 6.4 0"/>' },
  papa:     { nombre: "Papa", svg: '<path d="M4.5 13.5c0-5 4-8.5 8.5-8.5 3.8 0 6.5 2.6 6.5 6.5S16.2 19 11 19c-4 0-6.5-2-6.5-5.5z"/><circle cx="9" cy="11" r=".7" fill="currentColor" stroke="none"/><circle cx="13.5" cy="9" r=".7" fill="currentColor" stroke="none"/><circle cx="14.5" cy="14" r=".7" fill="currentColor" stroke="none"/>' },
  camote:   { nombre: "Camote", svg: '<path d="M3.5 15.5C4.5 10 10.5 6 16 6c2.8 0 4.5 1.8 4.5 4 0 5-7 9-12.5 9-3.3 0-5-1.4-4.5-3.5z"/><path d="M20.5 9.5l1.5-1M8 14.5c2.5 0 6-1.5 8-4"/>' },
  choclo:   { nombre: "Choclo", svg: '<path d="M12 2.5c2.6 0 3.8 4 3.8 9s-1.2 8-3.8 8-3.8-3-3.8-8 1.2-9 3.8-9z"/><path d="M8.6 8h6.8M8.3 12h7.4M8.8 16h6.4M12 2.5v17"/><path d="M8.2 13C5 14 4 17 4 21.5c3 0 5.2-1 6.3-3M15.8 13c3.2 1 4.2 4 4.2 8.5-3 0-5.2-1-6.3-3"/>' },
  arroz:    { nombre: "Arroz", svg: '<path d="M3 12.5h18c0 4.4-4 7.5-9 7.5s-9-3.1-9-7.5z"/><path d="M5.2 12.5C5.5 9.5 8.3 7.5 12 7.5s6.5 2 6.8 5"/><path d="M9.5 10.3l.6-.4M13.5 9.6l.6.3M11.5 11l.4.5M15.6 11.2l.5-.2M8 11.6l.5.3"/>' },
  cerdo:    { nombre: "Cerdo", svg: '<path d="M6.3 8.2L5 4.3l3.9 1.9M17.7 8.2L19 4.3l-3.9 1.9"/><circle cx="12" cy="13" r="7.5"/><ellipse cx="12" cy="15.2" rx="3" ry="2.2"/><circle cx="11" cy="15.2" r=".6" fill="currentColor" stroke="none"/><circle cx="13" cy="15.2" r=".6" fill="currentColor" stroke="none"/><circle cx="9" cy="10.8" r=".7" fill="currentColor" stroke="none"/><circle cx="15" cy="10.8" r=".7" fill="currentColor" stroke="none"/>' },
  verduras: { nombre: "Verduras", svg: '<path d="M8 13a3.5 3.5 0 0 1-.6-6.9A4 4 0 0 1 15 5.2a3.5 3.5 0 0 1 2 6.7A3 3 0 0 1 15 13z"/><path d="M10 13l.8 8h2.4l.8-8M12 17.5l-1.8-1.8M12 16.5l1.8-1.8"/>' },
  fideos:   { nombre: "Fideos", svg: '<path d="M3.5 13h17c0 4-3.8 7-8.5 7s-8.5-3-8.5-7z"/><path d="M7 13c0-3 1.5-4.5 1.5-7M10.5 13c0-3 1-5 1-8.5M14 13c0-2.5 1.2-4.5 1.2-7M17 13c0-2 .9-3.5.9-5.5"/>' },
};

/* Devuelve la lista de ingredientes (con su ícono) de un plato */
window.iconosDe = function (plato) {
  const lista = Array.isArray(plato.ingredientes)
    ? plato.ingredientes
    : String(plato.ingredientes || "").split(",");
  return lista
    .map(k => k.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
    .filter(k => window.INGREDIENTES[k])
    .map(k => window.INGREDIENTES[k]);
};

/* Crea la fila de íconos con su nombre debajo */
window.crearIngredientes = function (plato) {
  const items = window.iconosDe(plato);
  if (!items.length) return null;
  const ul = document.createElement("ul");
  ul.className = "ingredientes";
  ul.setAttribute("aria-label", "Ingredientes principales");
  items.forEach(i => {
    const li = document.createElement("li");
    li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${i.svg}</svg><span>${i.nombre}</span>`;
    ul.appendChild(li);
  });
  return ul;
};

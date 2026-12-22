/* Carta para el código QR (carta.html) */
const ORDEN = ["dia", "criolla", "marina", "fusion"];

function el(tag, clase, texto) {
  const e = document.createElement(tag);
  if (clase) e.className = clase;
  if (texto) e.textContent = texto;
  return e;
}

window.cargarCarta().then(platos => {
  const carta = document.getElementById("qrCarta");
  const nav = document.getElementById("qrSecciones");
  carta.innerHTML = "";

  ORDEN.forEach(cocina => {
    const lista = platos.filter(p => p.cocina === cocina);
    if (!lista.length) return;

    const seccion = el("section", "qr__seccion" + (cocina === "dia" ? " qr__seccion--dia" : ""));
    seccion.id = cocina;
    seccion.append(el("h2", "", window.NOMBRES_COCINA[cocina]));

    const ul = el("ul", "qr__lista");
    lista.forEach(p => {
      const li = el("li", "qr__plato");
      if (p.foto) {
        const img = el("img");
        img.src = p.foto; img.alt = ""; img.loading = "lazy";
        li.append(img);
      }
      const texto = el("div", "qr__texto");
      const linea = el("div", "qr__linea");
      linea.append(el("h3", "", p.nombre));
      if (p.precio) linea.append(el("span", "qr__precio", p.precio));
      texto.append(linea);
      if (p.descripcion) texto.append(el("p", "", p.descripcion));
      const iconos = window.crearIngredientes(p);
      if (iconos) texto.append(iconos);
      li.append(texto);
      ul.append(li);
    });
    seccion.append(ul);
    carta.append(seccion);

    const enlace = el("a", "", window.NOMBRES_COCINA[cocina]);
    enlace.href = "#" + cocina;
    nav.append(enlace);
  });

  if (!carta.children.length) carta.append(el("p", "qr__cargando", "La carta no tiene platos disponibles en este momento."));
  carta.setAttribute("aria-busy", "false");
});

/* =========================================================
   LA OLLA ROTA — interacción y animaciones
   ========================================================= */
document.documentElement.classList.add("js");

const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const WHATSAPP = "51998294673";
let PLATOS = [];   // se llena con cargarCarta() (js/datos.js)

/* ---------- Plato (foto o espacio vacío) ---------- */
function crearPlato(plato) {
  const div = document.createElement("div");
  if (plato.foto) {
    div.className = "plato";
    const img = document.createElement("img");
    img.src = plato.foto;
    img.alt = plato.nombre;
    img.loading = "lazy";
    div.appendChild(img);
  } else {
    div.className = "plato plato--vacio";
    div.setAttribute("aria-hidden", "true");
  }
  return div;
}

/* ---------- Platos de la casa ---------- */
function pintarDestacados() {
  const pista = document.getElementById("casaPista");
  PLATOS.filter(p => p.destacado && p.cocina !== "dia").forEach(p => {
    const art = document.createElement("article");
    art.className = "destacado";
    art.append(crearPlato(p));
    const h3 = document.createElement("h3");
    h3.textContent = p.nombre;
    const desc = document.createElement("p");
    desc.textContent = p.descripcion;
    art.append(h3, desc);
    art.setAttribute("data-animar", "");
    art.style.transitionDelay = `${(pista.children.length % 4) * 0.1}s`;
    pista.appendChild(art);
    observador.observe(art);
  });
}

/* ---------- Carta: pestañas por cocina + acordeón de platos ---------- */
const cartaFoto = document.getElementById("cartaFoto");

function mostrarFoto(destino, plato) {
  destino.innerHTML = "";
  if (plato.foto) {
    destino.classList.remove("foto--vacia");
    const img = document.createElement("img");
    img.src = plato.foto;
    img.alt = plato.nombre;
    destino.appendChild(img);
  } else {
    destino.classList.add("foto--vacia");
    const span = document.createElement("span");
    span.textContent = "Foto de " + plato.nombre.toLowerCase();
    destino.appendChild(span);
  }
}

/* La foto grande cambia con un fundido cuando se abre otro plato */
function cambiarFotoGrande(plato) {
  cartaFoto.classList.add("cambiando");
  setTimeout(() => {
    mostrarFoto(cartaFoto, plato);
    cartaFoto.classList.remove("cambiando");
  }, reducirMovimiento ? 0 : 250);
}

function abrirPlato(item, plato) {
  const lista = document.getElementById("cartaLista");
  lista.querySelectorAll(".plato-item").forEach(otro => {
    const abierto = otro === item;
    otro.classList.toggle("abierto", abierto);
    otro.querySelector("button").setAttribute("aria-expanded", String(abierto));
  });
  cambiarFotoGrande(plato);
}

function pintarCarta(filtro = "criolla") {
  const lista = document.getElementById("cartaLista");
  lista.innerHTML = "";
  const platos = PLATOS.filter(p => p.cocina === filtro);

  platos.forEach((p, i) => {
    const item = document.createElement("div");
    item.className = "plato-item entra";
    item.style.animationDelay = `${i * 60}ms`;
    const id = `plato-${filtro}-${i}`;

    const h3 = document.createElement("h3");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.setAttribute("aria-controls", id);
    boton.innerHTML = `<span></span><i class="plato-item__signo" aria-hidden="true"></i>`;
    boton.firstChild.textContent = p.nombre;
    h3.appendChild(boton);

    const panel = document.createElement("div");
    panel.className = "plato-item__panel";
    panel.id = id;
    panel.setAttribute("role", "region");
    const interior = document.createElement("div");
    interior.className = "plato-item__interior";

    // en celular la foto va dentro del plato abierto
    const fotoMovil = document.createElement("div");
    fotoMovil.className = "foto plato-item__foto";
    mostrarFoto(fotoMovil, p);

    const desc = document.createElement("p");
    desc.textContent = p.descripcion;
    interior.append(fotoMovil, desc);
    const iconos = window.crearIngredientes(p);
    if (iconos) interior.append(iconos);
    panel.appendChild(interior);

    item.append(h3, panel);
    boton.addEventListener("click", () => {
      if (item.classList.contains("abierto")) return;
      abrirPlato(item, p);
    });
    lista.appendChild(item);
  });

  const primero = lista.querySelector(".plato-item");
  if (primero) abrirPlato(primero, platos[0]);
}

document.querySelectorAll(".carta__filtros button").forEach(boton => {
  boton.addEventListener("click", () => {
    document.querySelectorAll(".carta__filtros button").forEach(b => b.setAttribute("aria-selected", "false"));
    boton.setAttribute("aria-selected", "true");
    pintarCarta(boton.dataset.filtro);
  });
});

/* ---------- Mensajes de WhatsApp prellenados ---------- */
const mensaje = encodeURIComponent("Hola La Olla Rota, quisiera hacer un pedido:");
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${mensaje}`;
});

/* ---------- Cabecera y menú móvil ---------- */
const cabecera = document.getElementById("cabecera");
const nav = document.getElementById("nav");
const toggle = document.getElementById("menuToggle");
const flotante = document.getElementById("whatsappFlotante");
const pedidos = document.getElementById("pedidos");

function alHacerScroll() {
  cabecera.classList.toggle("solida", window.scrollY > 40);
  // El botón flotante se esconde en el inicio y cuando ya se ve la sección de pedidos
  const r = pedidos.getBoundingClientRect();
  const pedidosVisible = r.top < window.innerHeight && r.bottom > 0;
  flotante.classList.toggle("oculto", window.scrollY < window.innerHeight * .6 || pedidosVisible);
}
window.addEventListener("scroll", alHacerScroll, { passive: true });
alHacerScroll();

function cerrarMenu() {
  nav.classList.remove("abierto");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menú");
  document.body.style.overflow = "";
}
toggle.addEventListener("click", () => {
  const abierto = nav.classList.toggle("abierto");
  toggle.setAttribute("aria-expanded", String(abierto));
  toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
  document.body.style.overflow = abierto ? "hidden" : "";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", cerrarMenu));
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarMenu(); });

/* ---------- Aparición suave al entrar en pantalla ---------- */
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observador.unobserve(e.target);
    }
  });
}, { threshold: .15 });
document.querySelectorAll("[data-animar]").forEach(el => observador.observe(el));

/* ---------- Animaciones con GSAP (solo escritorio) ---------- */
function animacionesEscritorio() {
  if (reducirMovimiento || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Entrada del título del hero
  gsap.from(".hero__titulo .linea > span", { yPercent: 110, duration: 1.2, ease: "power4.out", stagger: .12 });
  gsap.from(".hero__lugar, .hero__bajada, .hero__acciones", { opacity: 0, y: 20, duration: 1, delay: .5, stagger: .1, ease: "power3.out" });
  gsap.from(".hero__isotipo", { opacity: 0, y: -20, duration: 1.2, ease: "power3.out" });

  const mm = gsap.matchMedia();

  mm.add("(min-width: 901px)", () => {
    // El contenido del inicio sube y se desvanece suavemente al bajar
    gsap.to(".hero__contenido", {
      yPercent: -12, opacity: .2, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });

    // Fotos de nosotros: la de adelante se mueve más que la de atrás (profundidad)
    gsap.to(".nosotros__foto--2", {
      yPercent: -14, ease: "none",
      scrollTrigger: { trigger: ".nosotros", start: "top bottom", end: "bottom top", scrub: true }
    });

  });
}

/* ---------- Inicio ---------- */
document.getElementById("anio").textContent = new Date().getFullYear();
const paginaCargada = new Promise(r => document.readyState === "complete" ? r() : window.addEventListener("load", r));

window.cargarCarta().then(platos => {
  PLATOS = platos;
  pintarDestacados();
  pintarCarta();
  // las animaciones esperan a que la carta esté pintada, para medir bien el scroll horizontal
  paginaCargada.then(animacionesEscritorio);
});

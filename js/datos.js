/*
 * Carga de la carta
 * -----------------
 * Si en js/carta.js hay un enlace en CARTA_CSV_URL (una hoja de Google publicada como CSV),
 * la carta se lee de ahí cada vez que alguien abre la página. Así el personal del restaurante
 * puede cambiar platos desde el celular sin tocar el código.
 * Si no hay enlace, o la hoja no responde, se usa la lista de js/carta.js.
 */
window.NOMBRES_COCINA = { dia: "Menú del día", criolla: "Criolla", marina: "Marina", fusion: "Fusión" };

function leerCSV(texto) {
  const filas = [];
  let fila = [], campo = "", comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === ",") { fila.push(campo); campo = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && texto[i + 1] === "\n") i++;
      fila.push(campo); filas.push(fila); fila = []; campo = "";
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  return filas.filter(f => f.some(v => v.trim() !== ""));
}

function siONo(valor, porDefecto) {
  const v = String(valor ?? "").trim().toLowerCase();
  if (!v) return porDefecto;
  return ["si", "sí", "true", "1", "x"].includes(v);
}

function sinTildes(t) { return t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }

async function leerHoja(url) {
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error("La hoja respondió " + r.status);
  const [cabecera, ...filas] = leerCSV((await r.text()).replace(/^\uFEFF/, ""));
  const claves = cabecera.map(c => sinTildes(c.trim().toLowerCase()));
  return filas.map(f => {
    const o = {};
    claves.forEach((k, i) => o[k] = (f[i] ?? "").trim());
    return {
      nombre: o.nombre,
      descripcion: o.descripcion,
      cocina: sinTildes((o.cocina || "").toLowerCase()).replace("menu del dia", "dia"),
      foto: o.foto,
      precio: o.precio,
      destacado: siONo(o.destacado, false),
      disponible: siONo(o.disponible, true),
      ingredientes: o.ingredientes || "",
    };
  }).filter(p => p.nombre);
}

window.cargarCarta = async function () {
  let platos = window.CARTA || [];
  // Con ?sinhoja en la dirección se ignora la hoja y se usa js/carta.js (útil para probar cambios)
  const sinHoja = new URLSearchParams(location.search).has("sinhoja");
  if (window.CARTA_CSV_URL && !sinHoja) {
    try {
      platos = await leerHoja(window.CARTA_CSV_URL);
      // Si la hoja aún no tiene ingredientes o foto para un plato, se toman de js/carta.js (mismo nombre)
      const respaldo = new Map((window.CARTA || []).map(p => [p.nombre.toLowerCase(), p]));
      platos.forEach(p => {
        const r = respaldo.get(p.nombre.toLowerCase());
        if (!p.ingredientes) p.ingredientes = r?.ingredientes || "";
        if (!p.foto) p.foto = r?.foto || "";
      });
    }
    catch (e) { console.warn("No se pudo leer la hoja de la carta; se usa js/carta.js.", e); }
  }
  return platos.filter(p => p.disponible !== false);
};

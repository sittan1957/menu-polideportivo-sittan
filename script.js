const TELEFONO_WHATSAPP = "5491124017027";
const ALIAS_PAGO = "PREDIO.SITTAN";
const URL_MENU = "https://menu-polideportivo-sittan.netlify.app/";
const RUTA_QR_IMAGEN = "qr-menu.jpg";

const MENU_DATA = [
  {
    id: "especiales",
    titulo: "⭐ Platos Especiales",
    nota: "¡Todos los 29 son de ñoquis! (incluyen gaseosa, agua, jugo y pan)",
    items: [
      { nombre: "Marineras con puré", precio: 15000 },
      { nombre: "Milanesa a la fugazzeta con papas fritas", precio: 16000 },
      { nombre: "Pollo a la mostaza con arroz", precio: 12000 },
      { nombre: "Tallarines con estofado", precio: 12000 }
    ]
  },
  {
    id: "pastas",
    titulo: "🍝 Pastas",
    nota: "Todos los 29 son de ñoquis (incluyen gaseosa, agua, jugo y pan)",
    items: [
      { nombre: "Ravioles con bolognesa", precio: 12000 },
      { nombre: "Tallarines verdes con bolognesa", precio: 12000 },
      { nombre: "Tallarines blancos con bolognesa", precio: 12000 },
      { nombre: "Ñoquis con bolognesa", precio: 13000 },
      { nombre: "Sorrentinos con bolognesa", precio: 13000 }
    ]
  },
  {
    id: "parrilla",
    titulo: "🔥 Parrilla al Plato",
    nota: "Incluyen fritas, puré o ensalada",
    guarniciones: ["Con papas fritas", "Con puré", "Con ensalada"],
    items: [
      { nombre: "Parrillada — Parrilla para 2", precio: 65000, destacado: true },
      { nombre: "Parrillada — Parrilla para 4", precio: 120000, destacado: true },
      { nombre: "Vacío", precio: 18000 },
      { nombre: "Asado", precio: 18000 },
      { nombre: "Bondiola", precio: 14000 },
      { nombre: "Pechito", precio: 13000 },
      { nombre: "Pata y muslo", precio: 12000 },
      { nombre: "Pechuga", precio: 14000 },
      { nombre: "Pechuga gratinada", precio: 15000 },
      { nombre: "Bife", precio: 16000 },
      { nombre: "Costillita de cerdo", precio: 12000 },
      { nombre: "Churrasco", precio: 14000 }
    ]
  },
  {
    id: "milanesas",
    titulo: "🍽️ Milanesas",
    nota: "Incluyen fritas, puré o ensalada",
    guarniciones: ["Con papas fritas", "Con puré", "Con ensalada"],
    items: [
      { nombre: "Milanesa simple", precio: 13500 },
      { nombre: "Milanesa napolitana", precio: 16000 },
      { nombre: "Milanesa a caballo", precio: 15000 },
      { nombre: "Milanesa napolitana para 2", precio: 26000 }
    ]
  },
  {
    id: "sandwiches",
    titulo: "🍔 Sándwiches y Hamburguesas",
    nota: "Elegí opción Solo o Con Fritas",
    items: [
      { nombre: "Sándwich bondiola", opciones: [{ label: "Solo", precio: 12000 }, { label: "Con fritas", precio: 13500 }] },
      { nombre: "Sándwich bondiola J-Q o L-T", opciones: [{ label: "Solo", precio: 12000 }, { label: "Con fritas", precio: 13500 }] },
      { nombre: "Sándwich milanesa J-Q o L-T", opciones: [{ label: "Solo", precio: 12000 }, { label: "Con fritas", precio: 13500 }] },
      { nombre: "Sándwich milanesa chico simple", opciones: [{ label: "Solo", precio: 9000 }, { label: "Con fritas", precio: 11000 }] },
      { nombre: "Choripán a la pizza", opciones: [{ label: "Solo", precio: 9000 }, { label: "Con fritas", precio: 12000 }] },
      { nombre: "Choripán", opciones: [{ label: "Solo", precio: 7000 }, { label: "Con fritas", precio: 10000 }] },
      { nombre: "Morcipán", opciones: [{ label: "Solo", precio: 7000 }, { label: "Con fritas", precio: 10000 }] },
      { nombre: "Vacipán", opciones: [{ label: "Solo", precio: 13500 }, { label: "Con fritas", precio: 15000 }] },
      { nombre: "Paty", opciones: [{ label: "Solo", precio: 8000 }, { label: "Con fritas", precio: 11000 }] },
      { nombre: "Paty J-Q o L-T", opciones: [{ label: "Solo", precio: 9000 }, { label: "Con fritas", precio: 12000 }] },
      { nombre: "Sándwich bondiola súper (C/fritas)", precio: 15000 },
      { nombre: "Sándwich milanesa súper (C/fritas)", precio: 20000 },
      { nombre: "Sándwich milanesa chico súper (C/fritas)", precio: 15000 },
      { nombre: "Sándwich lomito súper (C/fritas)", precio: 16000 },
      { nombre: "Paty súper (C/fritas)", precio: 14000 }
    ]
  },
  {
    id: "variedad",
    titulo: "🥟 Variedad",
    items: [
      { nombre: "Empanadas por unidad", precio: 3000 },
      { nombre: "Empanadas por media docena", precio: 15000 },
      { nombre: "Empanadas por docena", precio: 30000 },
      { nombre: "Tortilla", precio: 12000 },
      { nombre: "Tortilla 1/2", precio: 8000 },
      { nombre: "Tortilla 1/4", precio: 6000 },
      { nombre: "Tortilla 1/4 con guarnición", precio: 8000 },
      { nombre: "Papas fritas grandes", precio: 10000 },
      { nombre: "Papas fritas chicas", precio: 9000 },
      { nombre: "Ensaladas grandes", precio: 9000 },
      { nombre: "Ensaladas chicas", precio: 6000 },
      { nombre: "Porción de tarta (1/4)", precio: 8000 }
    ]
  },
  {
    id: "bebidas",
    titulo: "🥤 Bebidas",
    items: [
      { nombre: "Gaseosa 500 ml", precio: 3500 },
      { nombre: "Gaseosa 1.5 L", precio: 6000 },
      { nombre: "Gaseosas 1.75 L", precio: 7000 },
      { nombre: "Gaseosa 2.5 L", precio: 8000 },
      { nombre: "Agua saborizada 500 ml", precio: 2500 },
      { nombre: "Agua saborizada 1 L", precio: 5000 },
      { nombre: "Agua 2 L", precio: 4000 },
      { nombre: "Agua 500 ml", precio: 2000 },
      { nombre: "Agua con gas 500 ml", precio: 2000 },
      { nombre: "Coca de vidrio 1 L", precio: 5000 },
      { nombre: "Cerveza Heineken 1 L", precio: 8000 },
      { nombre: "Cerveza Brahma 1 L", precio: 7000 },
      { nombre: "Cerveza en lata Brahma", precio: 4500 },
      { nombre: "Vino (Alma Mora / Dada / Valentín)", precio: 12000 },
      { nombre: "Vino blanco Cosecha Tardía", precio: 12000 },
      { nombre: "Vino blanco Alaris Dulce", precio: 10000 },
      { nombre: "Vino tinto Trumpeter", precio: 15000 }
    ]
  }
];

let carrito = [];
let categoriaActiva = "all";

function formatearPesos(valor) {
  return "$" + valor.toLocaleString("es-AR");
}

function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

function copiarAlias() {
  navigator.clipboard.writeText(ALIAS_PAGO);
  mostrarToast(`✓ Alias copiado: ${ALIAS_PAGO}`);
}

function abrirModalQR() {
  const qrImg = document.getElementById("qrImage");
  const qrLink = document.getElementById("qrMenuUrlText");
  const downloadLink = document.getElementById("downloadQrLink");

  if (qrImg) qrImg.src = RUTA_QR_IMAGEN;
  if (qrLink) {
    qrLink.href = URL_MENU;
    qrLink.textContent = URL_MENU;
  }
  if (downloadLink) downloadLink.href = RUTA_QR_IMAGEN;

  document.getElementById("qrModal").classList.remove("hidden");
}

function cerrarModalQR() {
  document.getElementById("qrModal").classList.add("hidden");
}

function copiarLinkMenu() {
  navigator.clipboard.writeText(URL_MENU);
  mostrarToast("✓ Enlace del menú copiado");
}

function renderizarMenu() {
  const contenedor = document.getElementById("menuContainer");
  const textoBusqueda = document.getElementById("searchInput").value.toLowerCase().trim();
  contenedor.innerHTML = "";

  const secColonia = document.getElementById("colonia");
  const secAlquileres = document.getElementById("alquileres");

  if (textoBusqueda !== "") {
    secColonia.classList.add("hidden");
    secAlquileres.classList.add("hidden");
  } else {
    secColonia.classList.toggle("hidden", categoriaActiva !== "all");
    secAlquileres.classList.toggle("hidden", categoriaActiva !== "all" && categoriaActiva !== "alquileres");
  }

  MENU_DATA.forEach((categoria) => {
    if (categoriaActiva !== "all" && categoriaActiva !== categoria.id && textoBusqueda === "") {
      return;
    }

    const itemsFiltrados = categoria.items.filter((item) =>
      item.nombre.toLowerCase().includes(textoBusqueda)
    );

    if (itemsFiltrados.length === 0) return;

    const sectionEl = document.createElement("section");
    sectionEl.className = "menu-category-block";

    sectionEl.innerHTML = `
      <div class="category-header">
        <h2>${categoria.titulo}</h2>
        ${categoria.nota ? `<span class="category-note">${categoria.nota}</span>` : ""}
      </div>
      <div class="items-grid"></div>
    `;

    const grid = sectionEl.querySelector(".items-grid");

    itemsFiltrados.forEach((item) => {
      const card = document.createElement("div");
      card.className = `menu-card ${item.destacado ? "highlight" : ""}`;

      const tieneOpciones = Boolean(item.opciones || categoria.guarniciones);
      let precioHTML = "";

      if (item.opciones) {
        precioHTML = `<div class="item-subprices">
          Solo: <strong>${formatearPesos(item.opciones[0].precio)}</strong> •
          C/fritas: <strong>${formatearPesos(item.opciones[1].precio)}</strong>
        </div>`;
      } else {
        precioHTML = `<div class="item-price">${formatearPesos(item.precio)}</div>`;
      }

      card.innerHTML = `
        <div class="item-info">
          ${item.destacado ? `<span class="badge-star">⭐ DESTACADO PARRILLA</span>` : ""}
          <h3>${item.nombre}</h3>
          ${precioHTML}
        </div>
        <button type="button" class="btn-add ${tieneOpciones ? "choose" : ""}">
          ${tieneOpciones ? "Elegir" : "+ Agregar"}
        </button>
      `;

      card.querySelector("button").addEventListener("click", () => {
        if (item.opciones) {
          abrirModalOpciones(item.nombre, "Elegí una presentación:", item.opciones);
        } else if (categoria.guarniciones) {
          const opcionesGuarnicion = categoria.guarniciones.map((g) => ({
            label: g,
            precio: item.precio
          }));
          abrirModalOpciones(item.nombre, "Elegí la guarnición incluida:", opcionesGuarnicion);
        } else {
          agregarAlCarrito(item.nombre, item.precio);
        }
      });

      grid.appendChild(card);
    });

    contenedor.appendChild(sectionEl);
  });
}

function seleccionarCategoria(catId, btnElement) {
  categoriaActiva = catId;
  document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
  btnElement.classList.add("active");
  renderizarMenu();
}

function filtrarMenu() {
  const input = document.getElementById("searchInput");
  document.getElementById("clearSearch").classList.toggle("hidden", input.value === "");
  renderizarMenu();
}

function limpiarBusqueda() {
  document.getElementById("searchInput").value = "";
  document.getElementById("clearSearch").classList.add("hidden");
  renderizarMenu();
}

function abrirModalOpciones(nombrePlato, subtitulo, opciones) {
  const modal = document.getElementById("optionModal");
  document.getElementById("modalTitle").textContent = nombrePlato;
  document.getElementById("modalSubtitle").textContent = subtitulo;

  const lista = document.getElementById("modalOptionsList");
  lista.innerHTML = "";

  opciones.forEach((op) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `
      <span>${op.label}</span>
      <strong>${formatearPesos(op.precio)}</strong>
    `;
    btn.onclick = () => {
      agregarAlCarrito(`${nombrePlato} (${op.label})`, op.precio);
      cerrarModalOpciones();
    };
    lista.appendChild(btn);
  });

  modal.classList.remove("hidden");
}

function cerrarModalOpciones() {
  document.getElementById("optionModal").classList.add("hidden");
}

function agregarAlCarrito(nombre, precio) {
  const existente = carrito.find((item) => item.nombre === nombre);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }
  actualizarBarraCarrito();
  mostrarToast("✓ Agregado al pedido");
}

function actualizarBarraCarrito() {
  const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  document.getElementById("cartCount").textContent = totalItems;
  document.getElementById("cartTotalBar").textContent = formatearPesos(totalPrecio);
  document.getElementById("cartTotalModal").textContent = formatearPesos(totalPrecio);
}

function abrirCarrito() {
  renderizarCarrito();
  document.getElementById("cartModal").classList.remove("hidden");
}

function cerrarCarrito() {
  document.getElementById("cartModal").classList.add("hidden");
}

function renderizarCarrito() {
  const contenedor = document.getElementById("cartItemsContainer");
  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = `<p style="text-align:center; color:#64748b; padding:20px 0;">Todavía no agregaste platos a tu pedido.</p>`;
    return;
  }

  carrito.forEach((item, index) => {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML = `
      <div>
        <strong>${item.nombre}</strong>
        <div style="font-size:0.85rem; color:#64748b;">${formatearPesos(item.precio)} c/u</div>
      </div>
      <div class="qty-controls">
        <button type="button" class="qty-btn" onclick="cambiarCantidad(${index}, -1)">-</button>
        <strong>${item.cantidad}</strong>
        <button type="button" class="qty-btn" onclick="cambiarCantidad(${index}, 1)">+</button>
      </div>
    `;
    contenedor.appendChild(row);
  });
}

function cambiarCantidad(index, delta) {
  carrito[index].cantidad += delta;
  if (carrito[index].cantidad <= 0) {
    carrito.splice(index, 1);
  }
  actualizarBarraCarrito();
  renderizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  actualizarBarraCarrito();
  renderizarCarrito();
}

function consultarWhatsApp(mensaje) {
  const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

function enviarPedidoWhatsApp() {
  if (carrito.length === 0) {
    mostrarToast("⚠️ Agregá al menos un producto");
    return;
  }

  const notas = document.getElementById("orderNotes").value.trim();
  const total = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  let texto = "Hola! Quisiera hacer el siguiente pedido en *Polideportivo Navales (Predio SITTAN)*:\n\n";
  carrito.forEach((item) => {
    texto += `• ${item.cantidad}x ${item.nombre} — ${formatearPesos(item.precio * item.cantidad)}\n`;
  });
  texto += `\n*Total estimado:* ${formatearPesos(total)}`;
  texto += `\n*Alias pago:* ${ALIAS_PAGO}`;
  if (notas) {
    texto += `\n*Notas / Entrega:* ${notas}`;
  }
  texto += `\n*Menú:* ${URL_MENU}`;

  consultarWhatsApp(texto);
}

renderizarMenu();
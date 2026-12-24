const URL_API = "https://script.google.com/macros/s/AKfycby5myZ0i9IGHpsKkt4kUmA3SIi5c_BCrCUX4vCDBvq1MHGhmUmEfhclU5jgqUisb4gH/exec";

let productos = [];
let carrito = [];
let tipoEntrega = null;
let ubicacionLink = "";
const saborSeleccionadoPorId = {};

// Map de emojis sugeridos para las categorías del Excel
const EMOJIS_CAT = {
    'lo mas vendido': '🔥',
    'promos': '⚡',
    'fernet': '🌿',
    'vodka': '🍸',
    'aperitivos': '🍹',
    'gin': '🍸',
    'cervezas': '🍺',
    'vinos y espumantes': '🍷',
    'vinos espumantes': '🍷',
    'energizantes': '⚡',
    'sin alcohol': '🥤',
    'snacks y chocolates': '🍟',
    'snacks': '🍟',
    'cigarrillos': '🚬',
    'cigarros': '🚬',
    'unidades': '🍾',
    'hielo': '🧊'
};

// =========================
// NOTIFICACIÓN RÁPIDA (TOAST)
// =========================
function mostrarAviso(texto) {
    const toast = document.getElementById("toast-aviso");
    if (!toast) return alert(texto);
    toast.innerText = texto;
    toast.classList.add("visible");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.classList.remove("visible");
    }, 2800);
}

// =========================
// CARGAR PRODUCTOS DESDE GOOGLE SHEETS
// =========================
async function cargarProductos() {
    try {
        const res = await fetch(URL_API);
        const data = await res.json();

        productos = data
            .filter(p => (p.activo === true || String(p.activo).toUpperCase() === "TRUE") && String(p.nombre || '').trim() !== '')
            .map(p => {
                const tieneStockCol = p.stock !== undefined && p.stock !== '';
                const stockNum = tieneStockCol ? Number(p.stock) : null;
                const saboresArr = String(p.sabores || '')
                    .split(',')
                    .map(s => s.trim())
                    .filter(Boolean);
                const idNum = Number(p.id);
                if (saboresArr.length > 0 && !saborSeleccionadoPorId[idNum]) {
                    saborSeleccionadoPorId[idNum] = saboresArr[0];
                }
                return {
                    id: idNum,
                    nombre: String(p.nombre || '').trim(),
                    precio: Number(p.precio) || 0,
                    img: String(p.img || '').trim() || 'img/placeholder.png',
                    categoria: p.categoria ? String(p.categoria).toLowerCase().trim() : "unidades",
                    stock: stockNum,
                    sabores: saboresArr
                };
            });

        renderProductosDinamico();
        iniciarScrollSpy();

    } catch (error) {
        console.error("Error:", error);
        const contenedor = document.getElementById("catalogo-bebidas");
        if (contenedor) {
            contenedor.innerHTML = `<div class="cargando-box"><p>No se pudo cargar el catálogo. Intentá recargar la página.</p></div>`;
        }
    }
}

function seleccionarSabor(id, sabor) {
    saborSeleccionadoPorId[id] = sabor;
    const container = document.getElementById(`sabores-${id}`);
    if (container) {
        container.querySelectorAll('.sabor-chip').forEach(btn => {
            btn.classList.toggle('activo', btn.dataset.sabor === sabor);
        });
    }
}

// =========================
// RENDER DINÁMICO (PÍLDORAS + SECCIONES ABIERTAS)
// =========================
function renderProductosDinamico() {
    const contenedorCatalogo = document.getElementById("catalogo-bebidas");
    const navCategorias = document.getElementById("nav-categorias");
    if (!contenedorCatalogo || !navCategorias) return;

    contenedorCatalogo.innerHTML = "";
    navCategorias.innerHTML = "";

    const grupos = {};
    productos.forEach(p => {
        if (!grupos[p.categoria]) grupos[p.categoria] = [];
        grupos[p.categoria].push(p);
    });

    Object.keys(grupos).forEach((cat, index) => {
        const catId = cat.replace(/\s+/g, '-');
        const emoji = EMOJIS_CAT[cat] || '🥂';
        const esDestacada = (cat === "lo mas vendido" || cat === "promos");

        // 1. Crear píldora en barra superior
        const pill = document.createElement("button");
        pill.className = `cat-pill ${index === 0 ? 'activa' : ''}`;
        pill.dataset.target = `sec-${catId}`;
        pill.innerText = `${emoji} ${cat}`;
        pill.onclick = () => {
            const seccion = document.getElementById(`sec-${catId}`);
            if (seccion) {
                seccion.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        };
        navCategorias.appendChild(pill);

        // 2. Crear sección del catálogo
        const seccion = document.createElement("section");
        seccion.id = `sec-${catId}`;
        seccion.className = `categoria-seccion ${esDestacada ? 'seccion-destacada' : ''}`;

        seccion.innerHTML = `
            <div class="seccion-inner">
                <div class="seccion-header">
                    <h2 class="seccion-titulo">${emoji} ${cat.toUpperCase()}</h2>
                    <span class="seccion-count">${grupos[cat].length} opciones</span>
                </div>
                <div id="lista-${catId}" class="contenido-cat"></div>
            </div>
        `;

        contenedorCatalogo.appendChild(seccion);
        const listaContenedor = seccion.querySelector(`#lista-${catId}`);

        grupos[cat].forEach(prod => {
            const sinStock = (prod.stock !== null && prod.stock <= 0);
            const cantActual = carrito.filter(item => item.id === prod.id).length;
            const div = document.createElement("div");
            div.id = `card-${prod.id}`;
            div.className = `tarjeta-producto ${esDestacada ? 'tarjeta-destacada' : ''} ${cantActual > 0 ? 'con-items' : ''} ${sinStock ? 'sin-stock' : ''}`;

            const saboresHtml = (prod.sabores.length > 0 && !sinStock)
                ? `<div class="sabores-wrap" id="sabores-${prod.id}">
                    ${prod.sabores.map(s => {
                        const safeS = s.replace(/'/g, "\\'");
                        const active = (saborSeleccionadoPorId[prod.id] === s) ? 'activo' : '';
                        return `<button type="button" class="sabor-chip ${active}" data-sabor="${s.replace(/"/g, '&quot;')}" onclick="seleccionarSabor(${prod.id}, '${safeS}')">${s}</button>`;
                    }).join('')}
                   </div>`
                : '';

            div.innerHTML = `
                <div class="contenedor-imagen">
                    ${sinStock ? '<span class="badge-sin-stock">SIN STOCK</span>' : ''}
                    <img src="${prod.img}" alt="${prod.nombre}" loading="lazy" onerror="this.src='img/placeholder.png'">
                </div>
                <div class="tarjeta-info">
                    <h3>${prod.nombre}</h3>
                    ${saboresHtml}
                </div>
                <div class="tarjeta-footer">
                    <span class="precio-tag">$${prod.precio.toLocaleString('es-AR')}</span>
                    <div id="control-${prod.id}">
                        ${sinStock ? '<span class="txt-agotado">Agotado</span>' : generarHtmlControl(prod.id, cantActual)}
                    </div>
                </div>
            `;
            listaContenedor.appendChild(div);
        });
    });
}

function generarHtmlControl(id, cantidad) {
    if (cantidad === 0) {
        return `<button class="btn-add-circle" onclick="sumar(${id})" aria-label="Agregar">+</button>`;
    }
    return `
        <div class="contador-pill">
            <button onclick="restar(${id})" aria-label="Restar">−</button>
            <span id="cant-${id}">${cantidad}</span>
            <button onclick="sumar(${id})" aria-label="Sumar">+</button>
        </div>
    `;
}

// =========================
// SCROLL SPY PARA PÍLDORAS
// =========================
function iniciarScrollSpy() {
    const secciones = document.querySelectorAll(".categoria-seccion");
    const pills = document.querySelectorAll(".cat-pill");
    if (!secciones.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                pills.forEach(p => {
                    const activa = p.dataset.target === id;
                    p.classList.toggle("activa", activa);
                    if (activa) {
                        p.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                    }
                });
            }
        });
    }, { rootMargin: "-120px 0px -65% 0px" });

    secciones.forEach(sec => observer.observe(sec));
}

// =========================
// CARRITO (CON SABOR ELEGIDO)
// =========================
function sumar(id) {
    const prod = productos.find(p => p.id === id);
    if (!prod) return;
    if (prod.stock !== null && prod.stock <= 0) {
        mostrarAviso("Este producto está sin stock");
        return;
    }
    const saborElegido = (prod.sabores && prod.sabores.length > 0) ? (saborSeleccionadoPorId[id] || prod.sabores[0]) : '';
    const nombreFinal = saborElegido ? `${prod.nombre} (${saborElegido})` : prod.nombre;
    carrito.push({ id: prod.id, nombre: nombreFinal, precio: prod.precio });
    actualizarInterfaz(id);
}

function restar(id) {
    const index = carrito.findLastIndex(p => p.id === id);
    if (index !== -1) {
        carrito.splice(index, 1);
        actualizarInterfaz(id);
    }
}

function vaciarCarrito() {
    const idsAfectados = [...new Set(carrito.map(p => p.id))];
    carrito = [];
    idsAfectados.forEach(id => actualizarInterfaz(id));
    actualizarInterfaz(null);
}

function actualizarInterfaz(id) {
    if (id !== null) {
        const cantidadProducto = carrito.filter(p => p.id === id).length;
        const controlDiv = document.getElementById(`control-${id}`);
        const card = document.getElementById(`card-${id}`);

        if (controlDiv) controlDiv.innerHTML = generarHtmlControl(id, cantidadProducto);
        if (card) card.classList.toggle("con-items", cantidadProducto > 0);
    }

    const cantTotal = document.getElementById("contador-productos");
    const totalBarra = document.getElementById("total-barra");
    const resumenBox = document.getElementById("resumen-pedido");
    const listaResumen = document.getElementById("lista-resumen");

    const sumaTotal = carrito.reduce((acc, item) => acc + item.precio, 0);

    if (cantTotal) cantTotal.innerText = carrito.length;
    if (totalBarra) totalBarra.innerText = `$${sumaTotal.toLocaleString('es-AR')}`;

    if (resumenBox && listaResumen) {
        if (carrito.length === 0) {
            resumenBox.style.display = "none";
            listaResumen.innerHTML = "";
        } else {
            resumenBox.style.display = "block";
            const agrupado = {};
            carrito.forEach(item => {
                if (!agrupado[item.nombre]) {
                    agrupado[item.nombre] = { cant: 0, subtotal: 0 };
                }
                agrupado[item.nombre].cant += 1;
                agrupado[item.nombre].subtotal += item.precio;
            });

            listaResumen.innerHTML = Object.keys(agrupado).map(nombre => `
                <div class="item-resumen">
                    <span><strong>${agrupado[nombre].cant}x</strong> ${nombre}</span>
                    <span>$${agrupado[nombre].subtotal.toLocaleString('es-AR')}</span>
                </div>
            `).join("");
        }
    }
}

function irAEntrega() {
    const secEntrega = document.getElementById("seccion-entrega");
    if (secEntrega) {
        secEntrega.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

// =========================
// ENTREGA Y UBICACIÓN
// =========================
function seleccionarEntrega(tipo) {
    tipoEntrega = tipo;
    const btnRetiro = document.getElementById("btn-retiro");
    const btnDelivery = document.getElementById("btn-delivery");
    const campo = document.getElementById("campo-direccion");

    btnRetiro.classList.remove("activo");
    btnDelivery.classList.remove("activo");

    if (tipo === "retiro") {
        btnRetiro.classList.add("activo");
        campo.style.display = "none";
        ubicacionLink = "";
    } else {
        btnDelivery.classList.add("activo");
        campo.style.display = "block";
    }
}

function usarUbicacion() {
    const btnUbi = document.querySelector(".btn-ubicacion");
    btnUbi.innerHTML = "⏳ Obteniendo...";

    navigator.geolocation.getCurrentPosition(pos => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        ubicacionLink = `https://www.google.com/maps?q=${lat},${lon}`;

        btnUbi.innerHTML = "📍 Ubicación Cargada ✔";
        btnUbi.classList.add("activo");
    }, () => {
        btnUbi.innerHTML = "📍 Reintentar GPS";
        mostrarAviso("No se pudo obtener ubicación. Escribila abajo.");
    });
}

// =========================
// WHATSAPP
// =========================
function enviarPedido() {
    if (carrito.length === 0) {
        mostrarAviso("🛒 Agregá al menos una bebida al carrito");
        return;
    }

    if (!tipoEntrega) {
        mostrarAviso("👇 Elegí si retirás en el local o es delivery");
        irAEntrega();
        const card = document.querySelector(".entrega-card");
        if (card) {
            card.classList.add("resaltar");
            setTimeout(() => card.classList.remove("resaltar"), 1500);
        }
        return;
    }

    let mensaje = "🚀 *NUEVO PEDIDO - AV DRINKS*%0A%0A";
    const resumen = {};
    let total = 0;

    carrito.forEach(p => {
        resumen[p.nombre] = (resumen[p.nombre] || 0) + 1;
        total += p.precio;
    });

    for (let nombre in resumen) {
        mensaje += `• *${resumen[nombre]}x* ${nombre}%0A`;
    }

    mensaje += `%0A💰 *TOTAL: $${total.toLocaleString('es-AR')}*%0A`;
    mensaje += `────────────────────%0A`;

    if (tipoEntrega === "delivery") {
        const direccion = document.getElementById("direccion").value;
        mensaje += "🚗 *MODO:* Delivery%0A";
        if (ubicacionLink) {
            mensaje += `📍 *Ubicación:* ${ubicacionLink}%0A`;
        } else if (direccion.trim() !== "") {
            mensaje += `🏠 *Dirección:* ${direccion}%0A`;
        } else {
            mostrarAviso("📍 Falta tu dirección o ubicación GPS");
            irAEntrega();
            document.getElementById("direccion").focus();
            return;
        }
    } else {
        mensaje += "🏠 *MODO:* Retiro en local%0A";
    }

    window.open(`https://wa.me/5492634351883?text=${mensaje}`, "_blank");
}

cargarProductos();

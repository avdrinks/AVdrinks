/* -----------------------------------------
   AV DRINKS - DISEÑO URBANO NEÓN MODERNO
-------------------------------------------- */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-tap-highlight-color: transparent;
}

:root {
    --bg-dark: #0A0A0A;
    --card-bg: #131318;
    --card-border: rgba(255, 255, 255, 0.08);
    --cyan: #00eaff;
    --mint: #00ffcc;
    --pink: #ff007f;
    --text-muted: #9ca3af;
}

html {
    scroll-behavior: smooth;
    background-color: var(--bg-dark);
}

body {
    width: 100%;
    overflow-x: hidden;
    font-family: 'Rajdhani', sans-serif;
    color: #ffffff;
    background-color: var(--bg-dark);
    padding-bottom: 115px;
}

/* FONDO AMBIENTAL FIJO */
body::before {
    content: "";
    position: fixed;
    inset: 0;
    background: 
        radial-gradient(circle at 50% 0%, rgba(0, 234, 255, 0.14), transparent 55%),
        radial-gradient(circle at 85% 30%, rgba(255, 0, 127, 0.08), transparent 45%),
        url('img/fondo-bar.jpg') no-repeat center center;
    background-size: cover;
    filter: brightness(0.22) blur(4px);
    z-index: -1;
}

/* =========================
   TOPBAR FIJA + PÍLDORAS
========================= */
.topbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: rgba(10, 10, 12, 0.88);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(0, 234, 255, 0.18);
}

.topbar-inner {
    max-width: 960px;
    margin: 0 auto;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.brand-compact {
    display: flex;
    align-items: center;
    gap: 10px;
}

.logo-mini {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
    border: 1.5px solid var(--cyan);
    box-shadow: 0 0 10px rgba(0, 234, 255, 0.45);
}

.brand-title {
    display: block;
    font-family: 'Bebas Neue', sans-serif;
    font-size: 22px;
    letter-spacing: 1.2px;
    color: var(--cyan);
    line-height: 1;
}

.brand-sub {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    letter-spacing: 0.5px;
}

.topbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
}

.icon-pill {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #141419;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.icon-pill svg {
    width: 18px;
    height: 18px;
}

.icon-pill.wa {
    color: var(--mint);
    border: 1.5px solid var(--mint);
    box-shadow: 0 0 10px rgba(0, 255, 204, 0.25);
}

.icon-pill.ig {
    color: var(--pink);
    border: 1.5px solid var(--pink);
    box-shadow: 0 0 10px rgba(255, 0, 127, 0.25);
}

.icon-pill:active {
    transform: scale(0.92);
}

/* NAVEGACIÓN DE CATEGORÍAS */
.nav-categorias {
    max-width: 960px;
    margin: 0 auto;
    padding: 4px 14px 10px 14px;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
}

.nav-categorias::-webkit-scrollbar {
    display: none;
}

.cat-pill {
    flex-shrink: 0;
    padding: 7px 14px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    background: rgba(255, 255, 255, 0.04);
    color: #e5e7eb;
    font-family: 'Rajdhani', sans-serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.2s ease;
}

.cat-pill.activa {
    background: linear-gradient(90deg, var(--cyan), var(--mint));
    color: #0A0A0A;
    border-color: transparent;
    box-shadow: 0 0 14px rgba(0, 234, 255, 0.45);
}

/* =========================
   HERO & HORARIOS
========================= */
.hero {
    max-width: 960px;
    margin: 0 auto;
    padding: 22px 14px 18px 14px;
    text-align: center;
}

.logo-halo {
    width: 92px;
    height: 92px;
    margin: 0 auto 10px auto;
    border-radius: 50%;
    padding: 3px;
    background: linear-gradient(135deg, var(--cyan), var(--pink));
    box-shadow: 0 0 24px rgba(0, 234, 255, 0.35);
}

.logo {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: #0A0A0A;
    display: block;
}

h1 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 46px;
    letter-spacing: 2px;
    color: #ffffff;
    line-height: 0.95;
    text-shadow: 0 0 18px rgba(0, 234, 255, 0.4);
}

.tagline {
    font-size: 14px;
    color: #cbd5e1;
    margin-top: 6px;
    margin-bottom: 16px;
    font-weight: 500;
}

.horarios-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    max-width: 640px;
    margin: 0 auto;
}

.horario-card {
    background: rgba(19, 19, 24, 0.85);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 12px 10px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
}

.horario-card.destacado {
    border-color: rgba(0, 234, 255, 0.35);
    background: linear-gradient(180deg, rgba(0, 234, 255, 0.08), rgba(19, 19, 24, 0.9));
}

.horario-dias {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.8px;
    color: var(--cyan);
}

.horario-modo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 17px;
    letter-spacing: 0.5px;
    color: #ffffff;
    line-height: 1.1;
}

.horario-hora {
    font-size: 12px;
    font-weight: 600;
    color: var(--mint);
}

/* =========================
   SECCIONES DEL CATÁLOGO
========================= */
.acordeon-bebidas {
    width: 100%;
}

.categoria-seccion {
    padding: 20px 14px 24px 14px;
    scroll-margin-top: 108px;
}

.seccion-inner {
    max-width: 960px;
    margin: 0 auto;
}

.seccion-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 14px;
}

.seccion-titulo {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 1px;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 8px;
}

.seccion-count {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-muted);
}

/* BLOQUE DESTACADO DE ALTO CONTRASTE (LO MÁS VENDIDO / PROMOS) */
.categoria-seccion.seccion-destacada {
    background: linear-gradient(135deg, #00eaff 0%, #00ffcc 100%);
    color: #0A0A0A;
    margin: 6px 0 14px 0;
    box-shadow: 0 0 30px rgba(0, 234, 255, 0.2);
}

.categoria-seccion.seccion-destacada .seccion-titulo {
    color: #0A0A0A;
}

.categoria-seccion.seccion-destacada .seccion-count {
    color: rgba(10, 10, 10, 0.75);
    font-weight: 700;
}

/* GRILLA DE PRODUCTOS */
.contenido-cat {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
}

@media (min-width: 640px) {
    .contenido-cat {
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
    }
}

@media (min-width: 900px) {
    .contenido-cat {
        grid-template-columns: repeat(4, 1fr);
    }
}

/* TARJETA DE PRODUCTO */
.tarjeta-producto {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 18px;
    padding: 12px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    position: relative;
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
}

.tarjeta-producto.con-items {
    border-color: rgba(0, 234, 255, 0.55);
    box-shadow: 0 4px 18px rgba(0, 234, 255, 0.14);
}

.seccion-destacada .tarjeta-producto {
    background: #0d0d11;
    border-color: rgba(255, 255, 255, 0.12);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
}

.contenedor-imagen {
    width: 100%;
    height: 135px;
    border-radius: 12px;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.04) 0%, transparent 75%);
}

.tarjeta-producto img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: transform 0.25s ease;
}

.tarjeta-producto:hover img {
    transform: scale(1.04);
}

.tarjeta-destacada .contenedor-imagen {
    height: 155px;
    background: #16161d;
}

.tarjeta-destacada img {
    object-fit: cover;
    border-radius: 12px;
}

.tarjeta-info {
    text-align: left;
    margin-bottom: 10px;
}

.tarjeta-producto h3 {
    font-size: 15px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.2;
    min-height: 36px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.tarjeta-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    margin-top: auto;
}

.precio-tag {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 24px;
    letter-spacing: 0.5px;
    color: var(--mint);
    line-height: 1;
}

/* BOTÓN + MINIMALISTA Y STEPPER ACTIVO */
.btn-add-circle {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: linear-gradient(135deg, var(--cyan), var(--mint));
    color: #0A0A0A;
    font-size: 22px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 0 0 12px rgba(0, 234, 255, 0.4);
    transition: transform 0.15s ease;
}

.btn-add-circle:active {
    transform: scale(0.9);
}

.contador-pill {
    display: flex;
    align-items: center;
    gap: 6px;
    background: rgba(0, 234, 255, 0.14);
    border: 1px solid var(--cyan);
    border-radius: 999px;
    padding: 3px;
}

.contador-pill button {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: none;
    background: var(--cyan);
    color: #0A0A0A;
    font-size: 17px;
    font-weight: 800;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
}

.contador-pill button:active {
    transform: scale(0.9);
}

.contador-pill span {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 19px;
    min-width: 18px;
    text-align: center;
    color: #ffffff;
}

/* =========================
   SECCIÓN ENTREGA Y RESUMEN
========================= */
.tipo-entrega {
    max-width: 640px;
    margin: 10px auto 20px auto;
    padding: 0 14px;
}

.entrega-card {
    background: rgba(19, 19, 24, 0.92);
    border: 1px solid rgba(0, 234, 255, 0.25);
    border-radius: 20px;
    padding: 20px 16px;
    text-align: center;
    transition: box-shadow 0.3s ease;
}

.entrega-card.resaltar {
    box-shadow: 0 0 28px rgba(0, 234, 255, 0.55);
    border-color: var(--cyan);
}

.entrega-card h3 {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 28px;
    letter-spacing: 1px;
    color: var(--cyan);
}

.entrega-sub {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 2px;
    margin-bottom: 14px;
}

.opciones {
    display: flex;
    gap: 10px;
}

.opcion-btn {
    flex: 1;
    padding: 13px 10px;
    background: #0d0d11;
    border: 1.5px solid rgba(0, 234, 255, 0.35);
    color: #ffffff;
    border-radius: 14px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
}

.opcion-btn.activo {
    background: linear-gradient(90deg, var(--cyan), var(--mint));
    color: #0A0A0A;
    border-color: transparent;
    box-shadow: 0 0 18px rgba(0, 234, 255, 0.45);
}

#campo-direccion {
    margin-top: 14px;
}

.btn-ubicacion {
    width: 100%;
    padding: 12px;
    background: rgba(0, 255, 204, 0.08);
    border: 1.5px solid var(--mint);
    color: var(--mint);
    border-radius: 12px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 15px;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
}

.btn-ubicacion.activo {
    background: var(--mint);
    color: #0A0A0A;
    box-shadow: 0 0 15px rgba(0, 255, 204, 0.45);
}

.separador-o {
    margin: 10px 0;
    color: var(--text-muted);
    font-size: 13px;
}

#direccion {
    width: 100%;
    padding: 12px 14px;
    background: #0d0d11;
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #ffffff;
    border-radius: 12px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 15px;
    outline: none;
}

#direccion:focus {
    border-color: var(--cyan);
}

/* RESUMEN DEL CARRITO */
.resumen-pedido {
    margin-top: 18px;
    padding-top: 14px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    text-align: left;
}

.resumen-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--cyan);
}

.btn-vaciar {
    background: none;
    border: none;
    color: var(--pink);
    font-family: 'Rajdhani', sans-serif;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
}

.lista-resumen {
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 14px;
    color: #e5e7eb;
}

.item-resumen {
    display: flex;
    justify-content: space-between;
}

/* =========================
   BARRA FLOTANTE INFERIOR
========================= */
.barra-flotante {
    position: fixed;
    bottom: 14px;
    left: 50%;
    transform: translateX(-50%);
    width: 94%;
    max-width: 600px;
    background: rgba(15, 15, 20, 0.95);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(0, 234, 255, 0.35);
    border-radius: 999px;
    padding: 6px 6px 6px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.75);
    z-index: 9999;
}

.barra-info {
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
}

.badge-cant {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(0, 234, 255, 0.16);
    border: 1px solid var(--cyan);
    color: var(--cyan);
    font-family: 'Bebas Neue', sans-serif;
    font-size: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.barra-texto {
    display: flex;
    flex-direction: column;
    line-height: 1.05;
}

.barra-label {
    font-size: 11px;
    color: var(--text-muted);
    font-weight: 600;
}

#total-barra {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 21px;
    color: #ffffff;
    letter-spacing: 0.5px;
}

#btn-whatsapp {
    padding: 12px 18px;
    background: linear-gradient(90deg, var(--cyan), var(--mint));
    color: #0A0A0A;
    border: none;
    border-radius: 999px;
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 0 18px rgba(0, 234, 255, 0.4);
    transition: transform 0.15s ease;
}

#btn-whatsapp:active {
    transform: scale(0.96);
}

/* CARGANDO Y TOAST */
.cargando-box {
    text-align: center;
    padding: 40px 20px;
    color: var(--cyan);
}

.spinner {
    width: 34px;
    height: 34px;
    border: 3px solid rgba(0, 234, 255, 0.2);
    border-top-color: var(--cyan);
    border-radius: 50%;
    margin: 0 auto 10px auto;
    animation: spin 0.8s linear infinite;
}

@keyframes spin {
    to { transform: rotate(360deg); }
}

.toast-aviso {
    position: fixed;
    top: 85px;
    left: 50%;
    transform: translateX(-50%) translateY(-20px);
    background: #141419;
    border: 1px solid var(--pink);
    color: #ffffff;
    padding: 10px 18px;
    border-radius: 999px;
    font-size: 14px;
    font-weight: 700;
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.7);
    opacity: 0;
    pointer-events: none;
    transition: all 0.25s ease;
    z-index: 10000;
}

.toast-aviso.visible {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
}

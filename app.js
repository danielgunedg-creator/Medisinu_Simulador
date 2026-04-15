// =====================================================================
// CONFIGURACIÓN BASE
// =====================================================================
const numSedes = 19;
const numNodos = 4;

// 200 productos médicos
const productosGlobales = [
    "Tapabocas", "Guantes Nitrilo", "Jeringa 5ml", "Gasa Estéril", "Alcohol 70%", "Bisturí #11", "Sutura Seda", "Suero Fisiológico", "Algodón", "Vendas",
    "Jeringa 10ml", "Guantes Látex", "Gasa No Estéril", "Bisturí #15", "Sutura Nylon", "Dextrosa 5%", "Isodine Solución", "Micropore", "Esparadrapo", "Bajalénguas",
    "Termómetro Digital", "Fonendoscopio", "Tensiómetro", "Oxímetro", "Catéter #18", "Catéter #20", "Catéter #22", "Bolsa Colectora", "Sonda Folley", "Sonda Nelaton",
    "Guantes de Manejo", "Mascarilla N95", "Careta Protección", "Bata Quirúrgica", "Gorro Enfermera", "Polainas", "Jabón Quirúrgico", "Gel Antibacterial", "Clorhexidina", "Agua Oxigenada",
    "Cánula Nasal", "Máscara Reservorio", "Tubería Oxígeno", "Humidificador", "Flujómetro", "Aguja Hipodérmica", "Yelco #18", "Yelco #20", "Yelco #22", "Yelco #24",
    "Compresa Abdominal", "Apósito Transparente", "Venda de Yeso", "Venda Elástica", "Venda de Cobán", "Algodón Laminado", "Drenaje Penrose", "Drenaje Redon", "Sonda Nasogástrica", "Sonda de Aspiración",
    "Electrodo Adulto", "Electrodo Pediátrico", "Papel EKG", "Gel Conductor", "Laringoscopio", "Tubo Endotraqueal", "Guía Intubación", "Cánula Guedel", "Mascarilla Laríngea", "Ambú Adulto",
    "Ambú Pediátrico", "Bolsa de Reanimación", "Llave de 3 Vías", "Extensión Anestesia", "Buretrol", "Equipo Microgoteo", "Equipo Macrogoteo", "Equipo Transfusión", "Filtro Sangre", "Torniquete",
    "Tubo Tapa Roja", "Tubo Tapa Lila", "Tubo Tapa Azul", "Tubo Tapa Amarilla", "Lanzeta", "Portaobjetos", "Cubreobjetos", "Recolector Orina", "Recolector Coprológico", "Contenedor Guardian",
    "Bolsa Roja Bio", "Bolsa Gris", "Bolsa Verde", "Desinfectante Quirófano", "Limpiador Ultrasónico", "Lubricante Quirúrgico", "Especulo Vaginal", "Citobrush", "Espátula Ayre", "Fijador Citológico",
    "Curitas", "Sutura Catgut", "Sutura Prolene", "Sutura Vicryl", "Malla Quirúrgica", "Cera para Hueso", "Grapadora Piel", "Extractor Grapas", "Drenaje Hemovac", "Bolsa de Colostomía",
    "Barrera Protectora", "Pasta Niveladora", "Polvo Stomahesive", "Toalla Desinfectante", "Sábana Desechable", "Funda Almohada", "Pañal Adulto", "Pañal Pediátrico", "Crema Antipañalitis", "Pañitos Húmedos",
    "Clonixino Lisina", "Acetaminofén Jarabe", "Dipirona Ampolla", "Diclofenaco Gel", "Gasas Vaselinadas", "Parches Hidrocoloide", "Alginato Calcio", "Hidrogel", "Pomada Desbridante", "Sulfadiazina Plata",
    "Glucómetro", "Tiras Reactivas", "Lancetas Digitales", "Humidificador CPAP", "Máscara CPAP", "Filtro Respirador", "Circuito Paciente", "Boca de Aspiración", "Filtro HEPA", "Sensor SpO2",
    "Cable EKG", "Manguito Tensión", "Bombilla Laringo", "Batería Desfibrilador", "Electrodos DEA", "Gel para Ultrasonido", "Papel Termosensible", "Limpiador de Lentes", "Kit Citología", "Espéculo Otorrino",
    "Baja lenguas madera", "Hisopo Dacrón", "Medio Transporte", "Punta Micropipeta", "Tubo Eppendorf", "Placa Petri", "Agar Sangre", "Agar MacConkey", "Tinción Gram", "Aceite Inmersión",
    "Caja de Bioseguridad", "Guardián Agujas", "Bolsa Residuos Especiales", "Jabón Enzimático", "Detergente Grado Médico", "Alcohol Glicerinado", "Toalla de Papel", "Dispensador Jabón", "Tapa Oídos", "Gafas Protectoras",
    "Escudo Facial", "Chaleco Plomado", "Cuello Plomado", "Marcador Quirúrgico", "Regla Médica", "Martillo Reflejos", "Diapasón", "Linterna Examen", "Espejo Laríngeo", "Otoscopio",
    "Oftalmoscopio", "Cinta Métrica", "Báscula Bebés", "Tallímetro", "Negatoscopio", "Portabueros", "Escalerilla 2 Pasos", "Mesa Mayo", "Lámpara Cielítica", "Aspirador Secreciones",
    "Nebulizador", "Concentrador Oxígeno", "Cilindro Oxígeno", "Regulador Oxígeno", "Silla Ruedas", "Muletas Aluminio", "Caminador Fijo", "Bastón de Apoyo", "Cabestrillo Tela", "Inmovilizador Cuello"
];

while(productosGlobales.length < 200) productosGlobales.push(`Insumo Médico Especializado ${productosGlobales.length + 1}`);
if(productosGlobales.length > 200) productosGlobales.length = 200;

const limitReordenLocal = 30;
const qtyMax = 100;

// =====================================================================
// ESTADO GLOBAL CONFIGURABLE
// =====================================================================
let sedesConfig = [];
for(let i = 0; i < numSedes; i++) {
    const loc = i < 11 ? 'CÓR' : 'SUC';
    const productosIniciales = {};
    productosGlobales.forEach(p => productosIniciales[p] = qtyMax);
    sedesConfig.push({
        nombre: `Sede ${i+1}`,           // editable por el usuario
        loc,                               // CÓR o SUC (referencia interna)
        direccion: '',                     // editable: dirección física
        productos: productosIniciales,     // producto -> stock actual
        maxPacientesDia: 15                // editable
    });
}

let nodosConfig = [
    { name: 'Nodo Validador 1', diasValidacion: 2 },
    { name: 'Nodo Validador 2', diasValidacion: 2 },
    { name: 'Nodo Validador 3', diasValidacion: 2 },
    { name: 'Nodo Validador 4', diasValidacion: 2 }
];

let centroCostosConfig = { diasProcesamiento: 3 };
let proveedorConfig    = { diasEntrega: 5 };

// Variables de tiempo — 6 meses = 6 × 20 días × 10 horas = 1200 ticks
let currentTick = 0;
const maxTicks  = 1200;
let baseTickMs  = 500;
let speedMultiplier = 1;
let simuladorActivo = null;

// DOM refs
const sedesContainer  = document.getElementById('container-sedes');
const nodosContainer  = document.getElementById('container-nodos');
const centro          = document.getElementById('centro-0');
const proveedor       = document.getElementById('proveedor-0');
const pathsLayer      = document.getElementById('paths-layer');
const particlesLayer  = document.getElementById('particles-layer');
const valMonth = document.getElementById('val-month');
const valDay   = document.getElementById('val-day');
const valWeek  = document.getElementById('val-week');
const valHour  = document.getElementById('val-hour');
const speedVal    = document.getElementById('speed-val');
const speedSlider = document.getElementById('speed-slider');

// Runtime state
let sedes = [];
let nodos = [];

// =====================================================================
// INIT
// =====================================================================
function initData() {
    sedesContainer.innerHTML = '';
    nodosContainer.innerHTML = '';
    sedes = [];
    nodos = [];
    currentTick = 0;

    sedesConfig.forEach((cfg, i) => {
        const id = `sede-${i}`;
        const nodoAsignado = `nodo-${i % numNodos}`;
        const inv = Object.assign({}, cfg.productos);
        const div = document.createElement('div');
        div.className = 'node-card sede';
        div.id = id;
        div.innerHTML = buildSedeCardHTML(id, cfg.nombre, cfg.loc, cfg.direccion, inv);
        sedesContainer.appendChild(div);
        sedes.push({
            id, target: nodoAsignado, inventario: inv,
            pedidoEnCamino: {}, pacientes: 0, elem: div,
            name: cfg.nombre, cfgIndex: i
        });
    });

    nodosConfig.forEach((cfg, i) => {
        const id = `nodo-${i}`;
        const div = document.createElement('div');
        div.className = 'node-card nodo';
        div.id = id;
        div.innerHTML = buildNodoCardHTML(id, cfg.name, cfg.diasValidacion);
        nodosContainer.appendChild(div);
        nodos.push({ id, elem: div, ordersReceived: 0, cfgIndex: i, ordersLog: [] });
    });

    document.getElementById('centro-dias').textContent    = centroCostosConfig.diasProcesamiento;
    document.getElementById('proveedor-dias').textContent = proveedorConfig.diasEntrega;
}

function buildSedeCardHTML(id, nombre, loc, direccion, inv) {
    const productos = Object.keys(inv);
    return `
        <div class="title-row">
            <div class="sede-title-block">
                <div style="display:flex;align-items:center;gap:6px;">
                    <span class="title">${nombre}</span>
                    <span class="sede-loc-badge">${loc}</span>
                </div>
                ${direccion ? `<div class="sede-address"><i class="fas fa-map-marker-alt"></i> ${direccion}</div>` : ''}
            </div>
            <span class="pacientes-badge"
                  title="Pacientes atendidos — clic para añadir manualmente"
                  id="${id}-pacientes"
                  onclick="openAddPacientesDialog('${id}', event)"
                  data-tooltip="Añadir pacientes manualmente">
                <i class="fas fa-user-injured"></i> 0
            </span>
        </div>
        <div class="inventory-header">
            <span>Inventario (${productos.length} prod.)</span>
            <span class="stock-status-summary" id="${id}-summary">Ok</span>
        </div>
        <ul class="inventory-list scrollable" id="${id}-invlist">
            ${productos.map(p => `
                <li class="inv-item high" id="${id}-item-${CSS.escape(p)}">
                    <span>${p}</span> <span class="qty">${inv[p]}</span>
                </li>
            `).join('')}
        </ul>
    `;
}

function buildNodoCardHTML(id, name, dias) {
    return `
        <span class="title">${name}</span>
        <span class="stock-title" style="margin-top:10px;display:block;font-size:0.75rem;color:var(--primary);font-weight:700">
            Pedidos recibidos: <span style="color:var(--text-header);font-weight:900" id="${id}-pedidos">0</span>
        </span>
        <span style="font-size:0.7rem;color:#66788a;margin-top:5px;display:block;">Días validación: <strong>${dias}</strong></span>
    `;
}

// =====================================================================
// SVG CONNECTIONS
// =====================================================================
function drawSVGLine(elem1, elem2, color, className) {
    const rect1 = elem1.getBoundingClientRect();
    const rect2 = elem2.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const mainRect = document.querySelector('.simulator-container').getBoundingClientRect();
    if(!rect1 || !rect2) return;
    const x1 = rect1.left - mainRect.left + rect1.width/2;
    const y1 = rect1.top  - mainRect.top + scrollTop + rect1.height/2;
    const x2 = rect2.left - mainRect.left + rect2.width/2;
    const y2 = rect2.top  - mainRect.top + scrollTop + rect2.height/2;
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1); line.setAttribute('y1', y1);
    line.setAttribute('x2', x2); line.setAttribute('y2', y2);
    line.setAttribute('stroke', color);
    line.setAttribute('class', `path-line ${className}`);
    pathsLayer.appendChild(line);
}

function drawConnections() {
    pathsLayer.style.height = document.documentElement.scrollHeight + 'px';
    pathsLayer.innerHTML = pathsLayer.innerHTML.substring(0, pathsLayer.innerHTML.indexOf('</defs>') + 7);
    sedes.forEach(s => {
        const tgt = document.getElementById(s.target);
        if(tgt) drawSVGLine(s.elem, tgt, '#9fb9cc', 'path-sede-nodo');
    });
    nodos.forEach(n => drawSVGLine(n.elem, centro, '#9fb9cc', 'path-nodo-centro'));
    drawSVGLine(centro, proveedor, '#9fb9cc', 'path-centro-prov');
}

// =====================================================================
// UPDATE UI DE SEDE
// =====================================================================
function updateSedeUI(sede) {
    const badge = document.getElementById(`${sede.id}-pacientes`);
    if(badge) badge.innerHTML = `<i class="fas fa-user-injured"></i> ${sede.pacientes}`;
    let deficitExtreme = false, anyLow = false, itemsInAlert = 0;
    Object.keys(sede.inventario).forEach(p => {
        const key   = `${sede.id}-item-${CSS.escape(p)}`;
        const itemLI = document.getElementById(key);
        if(!itemLI) return;
        const count = sede.inventario[p];
        itemLI.querySelector('.qty').innerText = count;
        itemLI.className = 'inv-item';
        if(count <= 0)                  { itemLI.classList.add('low'); deficitExtreme = true; itemsInAlert++; }
        else if(count < limitReordenLocal){ itemLI.classList.add('low'); anyLow = true; itemsInAlert++; }
        else if(count >= 80)            { itemLI.classList.add('high'); }
        else                            { itemLI.classList.add('med'); }
    });
    const summaryElem = document.getElementById(`${sede.id}-summary`);
    if(!summaryElem) return;
    if(deficitExtreme) {
        sede.elem.classList.add('alert');
        summaryElem.innerText = `CRÍTICO (${itemsInAlert})`;
        summaryElem.className = 'stock-status-summary text-danger';
    } else if(anyLow) {
        sede.elem.classList.add('low-stock');
        summaryElem.innerText = `Bajo (${itemsInAlert})`;
        summaryElem.className = 'stock-status-summary text-warning';
    } else {
        sede.elem.classList.remove('alert', 'low-stock');
        summaryElem.innerText = 'Operacional';
        summaryElem.className = 'stock-status-summary text-success';
    }
}

// =====================================================================
// AÑADIR PACIENTES MANUAL
// =====================================================================
function openAddPacientesDialog(sedeId, event) {
    event.stopPropagation();
    const existing = document.getElementById('manual-pac-popup');
    if(existing) existing.remove();

    const sede = sedes.find(s => s.id === sedeId);
    if(!sede) return;

    const badge = document.getElementById(`${sedeId}-pacientes`);
    const rect  = badge.getBoundingClientRect();

    const popup = document.createElement('div');
    popup.id = 'manual-pac-popup';
    popup.className = 'manual-pac-popup';
    popup.innerHTML = `
        <div class="manual-pac-title"><i class="fas fa-user-plus"></i> Añadir pacientes</div>
        <div class="manual-pac-name">${sede.name}</div>
        <div class="manual-pac-row">
            <input id="manual-pac-qty" class="field-input" type="number" min="1" max="999" value="1" style="width:70px">
            <button class="btn-add-prod" id="manual-pac-confirm"><i class="fas fa-plus"></i> Añadir</button>
            <button class="btn-remove-prod" id="manual-pac-cancel" style="color:#333;font-size:1rem;">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    // Position below badge
    popup.style.top  = (rect.bottom + window.scrollY + 6) + 'px';
    popup.style.left = Math.min(rect.left + window.scrollX, window.innerWidth - 280) + 'px';
    document.body.appendChild(popup);
    document.getElementById('manual-pac-qty').focus();
    document.getElementById('manual-pac-qty').select();

    document.getElementById('manual-pac-confirm').onclick = () => applyManualPacientes(sedeId);
    document.getElementById('manual-pac-cancel').onclick  = () => popup.remove();
    document.getElementById('manual-pac-qty').onkeydown   = e => { if(e.key === 'Enter') applyManualPacientes(sedeId); if(e.key === 'Escape') popup.remove(); };

    setTimeout(() => {
        function outside(e) {
            if(!popup.contains(e.target) && e.target !== badge) {
                popup.remove();
                document.removeEventListener('click', outside);
            }
        }
        document.addEventListener('click', outside);
    }, 100);
}

function applyManualPacientes(sedeId) {
    const qty  = parseInt(document.getElementById('manual-pac-qty')?.value || 0);
    const sede = sedes.find(s => s.id === sedeId);
    const popup = document.getElementById('manual-pac-popup');
    if(sede && qty > 0) {
        for(let i = 0; i < qty; i++) processAtenderPaciente(sede);
        showToast(`${qty} paciente(s) añadido(s) a ${sede.name}`);
    }
    if(popup) popup.remove();
}

// =====================================================================
// SENDING PARTICLES
// =====================================================================
function sendParticle(fromId, toId, type, label='', callback=null) {
    const fromElem = document.getElementById(fromId);
    const toElem   = document.getElementById(toId);
    if(!fromElem || !toElem) return;
    const stepDurationMs = (baseTickMs * 1.5) / speedMultiplier;
    const fromRect  = fromElem.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const mainRect  = document.querySelector('.simulator-container').getBoundingClientRect();
    const particle = document.createElement('div');
    particle.className = `particle ${type}`;
    particle.innerHTML = label;
    const startX = fromRect.left - mainRect.left + fromRect.width/2;
    const startY = fromRect.top  - mainRect.top + scrollTop + fromRect.height/2;
    particle.style.left = `${startX}px`;
    particle.style.top  = `${startY}px`;
    particle.style.transitionDuration = `${stepDurationMs}ms`;
    particlesLayer.appendChild(particle);
    setTimeout(() => {
        particle.classList.add('visible');
        const toRect = toElem.getBoundingClientRect();
        particle.style.left = `${toRect.left - mainRect.left + toRect.width/2}px`;
        particle.style.top  = `${toRect.top - mainRect.top + scrollTop + toRect.height/2}px`;
    }, 50);
    setTimeout(() => {
        particle.classList.remove('visible');
        setTimeout(() => { particle.remove(); if(callback) callback(); }, 100);
    }, stepDurationMs);
}

// =====================================================================
// CONSUMO DE PACIENTES
// =====================================================================
function processAtenderPaciente(sede) {
    sede.pacientes++;
    const productos = Object.keys(sede.inventario);
    const numProdToUse = Math.min(productos.length, Math.floor(Math.random() * 11) + 5);
    const prodsShuffled = [...productos].sort(() => 0.5 - Math.random());
    prodsShuffled.slice(0, numProdToUse).forEach(p => {
        if(sede.inventario[p] > 0) {
            const consumo = Math.floor(Math.random() * 4) + 1;
            sede.inventario[p] = Math.max(0, sede.inventario[p] - consumo);
        }
    });
    updateSedeUI(sede);
}

// =====================================================================
// GAME TICK — 6 meses = 1200 ticks
// =====================================================================
function gameTick() {
    currentTick++;
    if(currentTick > maxTicks) { pauseSimulation(); return; }
    let hour        = ((currentTick - 1) % 10) + 1;
    let absoluteDay = Math.floor((currentTick - 1) / 10) + 1;
    let month       = Math.floor((absoluteDay - 1) / 20) + 1;
    let dayOfMonth  = ((absoluteDay - 1) % 20) + 1;
    let weekOfMonth = Math.floor((dayOfMonth - 1) / 5) + 1;
    let dayOfWeek   = ((dayOfMonth - 1) % 5) + 1;
    valMonth.innerText = month;
    valWeek.innerText  = weekOfMonth;
    valDay.innerText   = dayOfWeek;
    valHour.innerText  = hour;
    const atencionesQty = Math.floor(Math.random() * 8) + 3;
    for(let i = 0; i < atencionesQty; i++) {
        const s = sedes[Math.floor(Math.random() * sedes.length)];
        processAtenderPaciente(s);
    }
    if(dayOfMonth === 18 && hour === 1) startRestockProcess(month);
}

// =====================================================================
// RESTOCK — registra orders en el log de cada nodo
// =====================================================================
function startRestockProcess(mes) {
    const mesActual = mes || parseInt(valMonth.innerText);
    sedes.forEach(s => {
        const pedido = {};
        Object.keys(s.inventario).forEach(p => {
            const qty = qtyMax - s.inventario[p];
            pedido[p] = qty > 0 ? qty : 0;
            s.pedidoEnCamino[p] = pedido[p];
        });

        // Registrar pedido en el log del nodo correspondiente
        const nodoRuntime = nodos.find(n => n.id === s.target);
        if(nodoRuntime) {
            nodoRuntime.ordersLog.push({
                sedeId:   s.id,
                sedeName: s.name,
                mes:      mesActual,
                semana:   parseInt(valWeek.innerText),
                timestamp: currentTick,
                productos: Object.assign({}, pedido)
            });
        }

        sendParticle(s.id, s.target, 'info', '<i class="fas fa-file-medical"></i>', () => {
            const n = nodos.find(nd => nd.id === s.target);
            if(n) { n.ordersReceived++; const el = document.getElementById(`${n.id}-pedidos`); if(el) el.innerText = n.ordersReceived; }
        });
    });

    const delay = baseTickMs / speedMultiplier;
    setTimeout(() => { nodos.forEach(n => sendParticle(n.id, centro.id, 'info', '<i class="fas fa-envelope-open-text"></i>')); }, delay * 3);
    setTimeout(() => { sendParticle(centro.id, proveedor.id, 'info', '<i class="fas fa-credit-card"></i>'); }, delay * 6);
    setTimeout(() => {
        sendParticle(proveedor.id, centro.id, 'merch', '<i class="fas fa-box"></i>', () => {
            nodos.forEach(n => {
                sendParticle(centro.id, n.id, 'merch', '<i class="fas fa-boxes"></i>', () => {
                    sedes.filter(s => s.target === n.id).forEach(s => {
                        sendParticle(n.id, s.id, 'merch', '<i class="fas fa-truck-loading"></i>', () => {
                            Object.keys(s.inventario).forEach(p => {
                                s.inventario[p] += (s.pedidoEnCamino[p] || 0);
                                s.pedidoEnCamino[p] = 0;
                            });
                            updateSedeUI(s);
                        });
                    });
                });
            });
        });
    }, delay * 15);
}

// =====================================================================
// REPORT FINAL
// =====================================================================
function showReport() {
    const tbody = document.querySelector('#report-table tbody');
    tbody.innerHTML = '';
    document.querySelector('.modal-title').innerText = 'Cierre de 6 Meses — Medisinu';
    document.querySelector('.modal-content p').innerText = 'Resumen de eficiencia del catálogo de productos por unidad médica.';
    sedes.forEach(s => {
        const productos = Object.keys(s.inventario);
        let criticosDesc = [], totalQty = 0;
        productos.forEach(p => { if(s.inventario[p] <= 0) criticosDesc.push(p); totalQty += s.inventario[p]; });
        const critHTML   = criticosDesc.length > 0 ? `<span class="text-danger">${criticosDesc.length} SKUs en Cero</span>` : 'Sin quiebres';
        const avgStock   = (totalQty / Math.max(1,productos.length)).toFixed(1);
        const efficiency = ((totalQty / (Math.max(1,productos.length) * qtyMax)) * 100).toFixed(1);
        tbody.innerHTML += `<tr>
            <td><strong>${s.name}</strong></td>
            <td>${s.pacientes}</td><td>${critHTML}</td>
            <td><span class="text-success">${efficiency}%</span> (Prom: ${avgStock}u)</td>
        </tr>`;
    });
    document.getElementById('reportModal').style.display = 'block';
}

// =====================================================================
// CONTROL SIMULACIÓN
// =====================================================================
function calculateInterval() { return baseTickMs / speedMultiplier; }

function pauseSimulation() {
    if(simuladorActivo) { clearInterval(simuladorActivo); simuladorActivo = null; }
    const btn = document.getElementById('btn-simulate');
    btn.innerHTML = '<i class="fas fa-check-circle"></i> Ciclo Completado';
    btn.disabled = true;
    if(currentTick >= maxTicks) setTimeout(showReport, 1000);
}

function startSimulation() {
    if(!simuladorActivo && currentTick < maxTicks) {
        simuladorActivo = setInterval(gameTick, calculateInterval());
        document.getElementById('btn-simulate').innerHTML = '<i class="fas fa-pause"></i> Pausar Simulación';
    }
}

document.getElementById('btn-simulate').addEventListener('click', () => { if(simuladorActivo) pauseSimulation(); else startSimulation(); });
document.getElementById('btn-burst').addEventListener('click', () => { sedes.forEach(s => { for(let i=0;i<15;i++) processAtenderPaciente(s); }); });
speedSlider.addEventListener('input', e => {
    speedMultiplier = parseFloat(e.target.value);
    speedVal.innerText = speedMultiplier + 'x';
    if(simuladorActivo) { clearInterval(simuladorActivo); simuladorActivo = setInterval(gameTick, calculateInterval()); }
});
document.getElementById('btn-restart').addEventListener('click', () => {
    document.getElementById('reportModal').style.display = 'none';
    const btn = document.getElementById('btn-simulate');
    btn.disabled = false;
    btn.innerHTML = '<i class="fas fa-play"></i> Iniciar Simulador';
    initData();
    valMonth.innerText='1'; valWeek.innerText='1'; valDay.innerText='1'; valHour.innerText='1';
    setTimeout(drawConnections, 400);
});
document.getElementById('close-modal').addEventListener('click', () => { document.getElementById('reportModal').style.display = 'none'; });
document.getElementById('btn-kpi').addEventListener('click', showKPIReport);
document.addEventListener('keydown', e => { if(e.key.toLowerCase() === 'g') showKPIReport(); });
document.getElementById('close-kpi').addEventListener('click', () => { document.getElementById('kpiModal').style.display = 'none'; });

// =====================================================================
// KPIs
// =====================================================================
let chartGlobalNivelServicio=null, chartGlobalQuiebres=null, chartSedeInventario=null, chartSedeDistribucion=null;

function showKPIReport() {
    const kpiSelect = document.getElementById('kpi-sede-select');
    kpiSelect.innerHTML = '<option value="global">Consolidado Nacional (Todas las sedes)</option>';
    sedes.forEach(s => { kpiSelect.innerHTML += `<option value="${s.id}">${s.name}</option>`; });
    kpiSelect.onchange = e => renderKPIs(e.target.value);
    renderKPIs('global');
    document.getElementById('kpiModal').style.display = 'block';
}

function renderKPIs(view) {
    const globalDash = document.getElementById('kpi-global-dashboard');
    const sedeDash   = document.getElementById('kpi-sede-dashboard');
    if(chartGlobalNivelServicio) chartGlobalNivelServicio.destroy();
    if(chartGlobalQuiebres)      chartGlobalQuiebres.destroy();
    if(chartSedeInventario)      chartSedeInventario.destroy();
    if(chartSedeDistribucion)    chartSedeDistribucion.destroy();
    Chart.defaults.color='#33475b'; Chart.defaults.font.family='Inter';

    if(view === 'global') {
        globalDash.style.display='block'; sedeDash.style.display='none';
        let totalPacientes=0, totalQuiebres=0, sumaServiceLevel=0;
        let sedesNames=[], sedesServiceLevels=[], sedesQuiebres=[];
        sedes.forEach(s => {
            totalPacientes += s.pacientes;
            const productos = Object.keys(s.inventario);
            let so=0;
            productos.forEach(p => { if(s.inventario[p]<=0) { so++; totalQuiebres++; } });
            const sl = (100-((so/Math.max(1,productos.length))*100)).toFixed(1);
            sumaServiceLevel += parseFloat(sl);
            sedesNames.push(s.name);
            sedesServiceLevels.push(sl); sedesQuiebres.push(so);
        });
        document.getElementById('kpi-gl-pacientes').innerText  = totalPacientes;
        document.getElementById('kpi-gl-servicio').innerText   = (sumaServiceLevel/sedes.length).toFixed(1)+'%';
        document.getElementById('kpi-gl-quiebres').innerText   = totalQuiebres;
        document.getElementById('kpi-gl-sobrestock').innerText = 'Análisis SKUs';
        const ctxS = document.getElementById('chartGlobalNivelServicio').getContext('2d');
        chartGlobalNivelServicio = new Chart(ctxS, { type:'bar', data:{ labels:sedesNames, datasets:[{ label:'Nivel de Servicio (%)', data:sedesServiceLevels, backgroundColor:'rgba(0,86,179,0.4)', borderColor:'#0056b3', borderWidth:1 }] }, options:{ responsive:true, scales:{ y:{ beginAtZero:true, max:100 } }, plugins:{ title:{ display:true, text:'Nivel de Servicio por Sede' } } } });
        const ctxQ = document.getElementById('chartGlobalQuiebres').getContext('2d');
        chartGlobalQuiebres = new Chart(ctxQ, { type:'line', data:{ labels:sedesNames, datasets:[{ label:'Productos en Quiebre', data:sedesQuiebres, backgroundColor:'rgba(220,53,69,0.2)', borderColor:'#dc3545', fill:true }] }, options:{ responsive:true, scales:{ y:{ beginAtZero:true } }, plugins:{ title:{ display:true, text:'Quiebres Totales por Sede' } } } });
    } else {
        globalDash.style.display='none'; sedeDash.style.display='block';
        const s = sedes.find(sd => sd.id === view);
        const productos = Object.keys(s.inventario);
        let stockOuts=0, sumStock=0, stockStatusCount={critico:0,normal:0,sobrestock:0}, top5Critical=[];
        productos.forEach(p => {
            const val=s.inventario[p]; sumStock+=val;
            if(val<=0){stockOuts++;stockStatusCount.critico++;}
            else if(val>=80){stockStatusCount.sobrestock++;}
            else{stockStatusCount.normal++;}
            top5Critical.push({name:p,val});
        });
        top5Critical.sort((a,b)=>a.val-b.val);
        const top5=top5Critical.slice(0,10);
        const serviceLevel=(100-((stockOuts/Math.max(1,productos.length))*100)).toFixed(1);
        document.getElementById('kpi-sd-pacientes').innerText=s.pacientes;
        document.getElementById('kpi-sd-servicio').innerText=serviceLevel+'%';
        document.getElementById('kpi-sd-stock').innerText=(sumStock/Math.max(1,productos.length)).toFixed(1);
        document.getElementById('kpi-sd-rotacion').innerText=sumStock>0?(s.pacientes/sumStock).toFixed(2):'0.00';
        const ctxI=document.getElementById('chartSedeInventario').getContext('2d');
        chartSedeInventario=new Chart(ctxI,{type:'bar',data:{labels:top5.map(x=>x.name),datasets:[{label:'Stock Crítico (Top 10)',data:top5.map(x=>x.val),backgroundColor:'rgba(220,53,69,0.7)'}]},options:{responsive:true,scales:{y:{beginAtZero:true,max:100}},plugins:{title:{display:true,text:'Top 10 Productos con Menor Stock'}}}});
        const ctxD=document.getElementById('chartSedeDistribucion').getContext('2d');
        chartSedeDistribucion=new Chart(ctxD,{type:'doughnut',data:{labels:['Crítico/Quiebre','Normal','Sobrestock'],datasets:[{data:[stockStatusCount.critico,stockStatusCount.normal,stockStatusCount.sobrestock],backgroundColor:['#dc3545','#0056b3','#28a745']}]},options:{responsive:true,maintainAspectRatio:false,plugins:{title:{display:true,text:'Distribución de SKUs'}}}});
    }
}

// =====================================================================
// EXPORTAR PDF
// =====================================================================
document.getElementById('btn-export-pdf').addEventListener('click', exportPDF);

function exportPDF() {
    const { jsPDF } = window.jspdf;
    if(!jsPDF) { alert('Librería PDF no disponible. Verifique conexión a Internet.'); return; }
    const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });

    doc.setFillColor(30,38,109); doc.rect(0,0,297,25,'F');
    doc.setTextColor(255,255,255); doc.setFontSize(16); doc.setFont('helvetica','bold');
    doc.text('MEDISINU — Reporte de Inventario y Estadísticas', 148, 11, {align:'center'});
    doc.setFontSize(9); doc.setFont('helvetica','normal');
    doc.text(`Generado: ${new Date().toLocaleString('es-CO')}  |  Mes: ${valMonth.innerText}  Semana: ${valWeek.innerText}  Día: ${valDay.innerText}`, 148, 18, {align:'center'});

    doc.setTextColor(30,38,109); doc.setFontSize(13); doc.setFont('helvetica','bold');
    doc.text('1. KPIs Globales', 14, 35);

    let totalPacientes=0, totalQuiebres=0, sumaServiceLevel=0;
    sedes.forEach(s => {
        totalPacientes+=s.pacientes;
        const prods=Object.keys(s.inventario); let so=0;
        prods.forEach(p=>{if(s.inventario[p]<=0){so++;totalQuiebres++;}});
        sumaServiceLevel+=(100-((so/Math.max(1,prods.length))*100));
    });
    doc.setFontSize(10); doc.setFont('helvetica','normal'); doc.setTextColor(51,71,91);
    doc.text(`Pacientes Totales: ${totalPacientes}`, 14, 44);
    doc.text(`Nivel de Servicio Promedio: ${(sumaServiceLevel/sedes.length).toFixed(1)}%`, 80, 44);
    doc.text(`Quiebres de Stock Totales: ${totalQuiebres}`, 180, 44);

    doc.setFontSize(13); doc.setFont('helvetica','bold'); doc.setTextColor(30,38,109);
    doc.text('2. Resumen por Unidad Médica', 14, 56);

    const tableRows = sedes.map(s => {
        const prods=Object.keys(s.inventario); let totalQty=0, stockOuts=0;
        prods.forEach(p=>{totalQty+=s.inventario[p]; if(s.inventario[p]<=0) stockOuts++;});
        const sl=(100-((stockOuts/Math.max(1,prods.length))*100)).toFixed(1);
        const cfg=sedesConfig[s.cfgIndex];
        return [s.name+(cfg.direccion?` — ${cfg.direccion}`:''), s.pacientes, prods.length, stockOuts, sl+'%', (totalQty/Math.max(1,prods.length)).toFixed(1)+' u', ((totalQty/(prods.length*qtyMax))*100).toFixed(1)+'%'];
    });
    doc.autoTable({ startY:60, head:[['Unidad / Dirección','Pacientes','Prods. Activos','Quiebres','Nivel Servicio','Stock Prom.','Eficiencia']], body:tableRows, styles:{fontSize:7,cellPadding:3}, headStyles:{fillColor:[30,38,109],textColor:255,fontStyle:'bold'}, alternateRowStyles:{fillColor:[240,247,255]}, margin:{left:14,right:14} });

    // Inventario por sede
    doc.addPage('landscape');
    doc.setFillColor(30,38,109); doc.rect(0,0,297,18,'F');
    doc.setTextColor(255,255,255); doc.setFontSize(13); doc.setFont('helvetica','bold');
    doc.text('3. Estado de Inventario por Sede (momento actual)', 148, 12, {align:'center'});
    let yPos=24;
    sedes.forEach(s => {
        if(yPos>170){doc.addPage('landscape');yPos=14;}
        const cfg = sedesConfig[s.cfgIndex];
        doc.setFontSize(10); doc.setFont('helvetica','bold'); doc.setTextColor(30,38,109);
        doc.text(`${s.name}${cfg.direccion?' — '+cfg.direccion:''}  |  Pacientes: ${s.pacientes}`, 14, yPos);
        yPos+=4;
        const prods=Object.keys(s.inventario);
        const invRows=prods.map(p=>{const qty=s.inventario[p]; return [p,qty,qty<=0?'CRÍTICO':qty<limitReordenLocal?'Bajo':qty>=80?'Alto':'Normal'];});
        doc.autoTable({ startY:yPos, head:[['Producto','Stock Actual','Estado']], body:invRows, styles:{fontSize:7,cellPadding:2}, headStyles:{fillColor:[0,86,179],textColor:255,fontStyle:'bold',fontSize:7}, alternateRowStyles:{fillColor:[248,251,255]}, margin:{left:14,right:14},
            didParseCell(data){if(data.column.index===2&&data.section==='body'){if(data.cell.raw==='CRÍTICO')data.cell.styles.textColor=[220,53,69];else if(data.cell.raw==='Bajo')data.cell.styles.textColor=[243,156,18];else if(data.cell.raw==='Alto')data.cell.styles.textColor=[40,167,69];}}
        });
        yPos=doc.lastAutoTable.finalY+8;
    });

    // Pedidos por nodo
    const allOrders = [];
    nodos.forEach(n => n.ordersLog.forEach(o => allOrders.push({...o, nodoId:n.id})));
    if(allOrders.length > 0) {
        doc.addPage('landscape');
        doc.setFillColor(30,38,109); doc.rect(0,0,297,18,'F');
        doc.setTextColor(255,255,255); doc.setFontSize(13); doc.setFont('helvetica','bold');
        doc.text('4. Histórico de Pedidos por Sede', 148, 12, {align:'center'});

        const bySedeMap = {};
        allOrders.forEach(o => {
            if(!bySedeMap[o.sedeId]) bySedeMap[o.sedeId] = {sedeName: o.sedeName, orders: []};
            bySedeMap[o.sedeId].orders.push(o);
        });

        let y=24;
        Object.values(bySedeMap).forEach(d => {
            if(y>180){doc.addPage('landscape'); y=14;}
            const lastOrder = d.orders[d.orders.length-1];
            const nonZero = Object.entries(lastOrder.productos).filter(([,qty])=>qty>0);
            doc.setFontSize(10); doc.setFont('helvetica','bold'); doc.setTextColor(30,38,109);
            doc.text(`${d.sedeName} — ${d.orders.length} pedido(s)`, 14, y);
            y+=4;
            doc.autoTable({ startY:y, head:[['Producto','Cantidad Pedida']], body:nonZero.map(([p,q])=>[p,q]), styles:{fontSize:7,cellPadding:2}, headStyles:{fillColor:[0,86,179],textColor:255,fontStyle:'bold',fontSize:7}, margin:{left:14,right:14} });
            y=doc.lastAutoTable.finalY+6;
        });
    }

    doc.save(`Medisinu_Reporte_Mes${valMonth.innerText}.pdf`);
}

// =====================================================================
// SIDEBAR TOGGLE
// =====================================================================
document.getElementById('sidebar-toggle').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('collapsed');
    document.body.classList.toggle('sidebar-collapsed');
    setTimeout(drawConnections, 300);
});

// =====================================================================
// CONFIG PANEL OPEN / CLOSE
// =====================================================================
let currentPanel = null;

function openPanel(type) {
    currentPanel = type;
    const panel   = document.getElementById('config-panel');
    const overlay = document.getElementById('config-overlay');
    const body    = document.getElementById('config-panel-body');
    const title   = document.getElementById('config-panel-title');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const navItem = document.getElementById(`nav-${type}`);
    if(navItem) navItem.querySelector('.nav-btn').classList.add('active');
    switch(type) {
        case 'sedes':       title.textContent='⚕ Unidades Médicas'; renderSedesPanel(body); break;
        case 'nodos':       title.textContent='🔵 Nodos Validadores'; renderNodosPanel(body); break;
        case 'centro':      title.textContent='🏥 Centro de Costos'; renderCentroPanel(body); break;
        case 'proveedores': title.textContent='🚛 Proveedores'; renderProveedoresPanel(body); break;
    }
    panel.classList.add('open');
    overlay.classList.add('open');
}

function closePanel() {
    document.getElementById('config-panel').classList.remove('open');
    document.getElementById('config-overlay').classList.remove('open');
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    currentPanel = null;
}

// =====================================================================
// PANEL: SEDES — nombre, dirección, productos, pacientes/día
// =====================================================================
function renderSedesPanel(body) {
    let selectedSedeIdx = 0;

    function render() {
        const cfg = sedesConfig[selectedSedeIdx];
        const productosActivos = Object.keys(cfg.productos);
        const productosDisponibles = productosGlobales.filter(p => !cfg.productos.hasOwnProperty(p));

        body.innerHTML = `
            <div class="config-section">
                <h3>Seleccionar Unidad</h3>
                <select class="config-select-sede" id="panel-sede-select">
                    ${sedesConfig.map((s,i) => `<option value="${i}" ${i===selectedSedeIdx?'selected':''}>${s.nombre} (${s.loc})</option>`).join('')}
                </select>
            </div>

            <div class="config-section">
                <h3>Identidad de la Sede</h3>
                <div class="config-field" style="flex-direction:column;align-items:flex-start;gap:6px;">
                    <label>Nombre de la Sede</label>
                    <input class="field-input" type="text" id="panel-sede-nombre" value="${cfg.nombre}"
                           placeholder="Ej: Hospital San José" style="width:100%;text-align:left;padding:7px 10px;">
                </div>
                <div class="config-field" style="flex-direction:column;align-items:flex-start;gap:6px;margin-top:8px;">
                    <label>Dirección</label>
                    <input class="field-input" type="text" id="panel-sede-direccion" value="${cfg.direccion}"
                           placeholder="Calle / Municipio / Departamento" style="width:100%;text-align:left;padding:7px 10px;">
                </div>
                <button class="config-apply-btn" id="btn-apply-nombre" style="margin-top:10px;" data-tooltip="Guardar nombre y dirección de la sede">
                    <i class="fas fa-save"></i> Guardar Identidad
                </button>
            </div>

            <div class="config-section">
                <h3>Pacientes por Día (máx.)</h3>
                <div class="config-field">
                    <label>Máx. pacientes/día</label>
                    <input class="field-input" type="number" min="1" max="500" id="panel-max-pacientes" value="${cfg.maxPacientesDia}">
                </div>
                <button class="config-apply-btn" id="btn-apply-pacientes" style="background:var(--secondary);" data-tooltip="Aplicar nuevo límite de pacientes por día">
                    <i class="fas fa-save"></i> Aplicar
                </button>
            </div>

            <div class="config-section">
                <h3>Inventario Activo (${productosActivos.length} productos)</h3>
                <div class="config-products-list" id="panel-prod-list">
                    ${productosActivos.map(p => `
                        <div class="config-product-row">
                            <span class="prod-name" title="${p}">${p}</span>
                            <input class="prod-qty" type="number" min="0" max="9999" value="${cfg.productos[p]}" data-prod="${p}" data-idx="${selectedSedeIdx}">
                            <button class="btn-remove-prod" data-prod="${p}" data-idx="${selectedSedeIdx}" title="Eliminar este producto de la sede">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
                <div class="config-add-row">
                    <select id="panel-new-prod">
                        <option value="">-- Añadir producto --</option>
                        ${productosDisponibles.map(p => `<option value="${p}">${p}</option>`).join('')}
                    </select>
                    <button class="btn-add-prod" id="btn-add-prod" data-tooltip="Añadir producto al inventario de esta sede">
                        <i class="fas fa-plus"></i> Añadir
                    </button>
                </div>
                <button class="config-apply-btn" id="btn-apply-inv" data-tooltip="Guardar cambios de cantidades en el inventario">
                    <i class="fas fa-save"></i> Guardar Cantidades
                </button>
            </div>
        `;

        // Events
        document.getElementById('panel-sede-select').onchange = e => { selectedSedeIdx=parseInt(e.target.value); render(); };

        document.getElementById('btn-apply-nombre').onclick = () => {
            const nuevoNombre = document.getElementById('panel-sede-nombre').value.trim();
            const nuevaDireccion = document.getElementById('panel-sede-direccion').value.trim();
            if(!nuevoNombre) { showToast('El nombre no puede estar vacío'); return; }
            sedesConfig[selectedSedeIdx].nombre   = nuevoNombre;
            sedesConfig[selectedSedeIdx].direccion = nuevaDireccion;
            const sedeRT = sedes.find(s => s.cfgIndex === selectedSedeIdx);
            if(sedeRT) {
                sedeRT.name = nuevoNombre;
                // Actualizar tarjeta visual
                const titleEl = sedeRT.elem.querySelector('.title');
                if(titleEl) titleEl.textContent = nuevoNombre;
                // Actualizar / crear dirección
                let addrEl = sedeRT.elem.querySelector('.sede-address');
                if(nuevaDireccion) {
                    if(!addrEl) {
                        addrEl = document.createElement('div');
                        addrEl.className = 'sede-address';
                        const block = sedeRT.elem.querySelector('.sede-title-block');
                        if(block) block.appendChild(addrEl);
                    }
                    addrEl.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${nuevaDireccion}`;
                } else if(addrEl) { addrEl.remove(); }
            }
            // Actualizar select del panel con el nuevo nombre
            const sel = document.getElementById('panel-sede-select');
            if(sel) sel.options[selectedSedeIdx].text = `${nuevoNombre} (${sedesConfig[selectedSedeIdx].loc})`;
            showToast('Identidad de la sede actualizada');
        };

        document.getElementById('btn-apply-pacientes').onclick = () => {
            const val = parseInt(document.getElementById('panel-max-pacientes').value);
            if(val > 0) { sedesConfig[selectedSedeIdx].maxPacientesDia = val; showToast('Máx. pacientes/día actualizado'); }
        };

        document.getElementById('btn-apply-inv').onclick = () => {
            document.querySelectorAll('.prod-qty').forEach(inp => {
                const p   = inp.dataset.prod;
                const idx = parseInt(inp.dataset.idx);
                const qty = parseInt(inp.value);
                if(!isNaN(qty) && qty >= 0) {
                    sedesConfig[idx].productos[p] = qty;
                    const sedeRT = sedes.find(s => s.cfgIndex === idx);
                    if(sedeRT && sedeRT.inventario.hasOwnProperty(p)) { sedeRT.inventario[p] = qty; updateSedeUI(sedeRT); }
                }
            });
            showToast('Inventario actualizado');
        };

        document.querySelectorAll('.btn-remove-prod').forEach(btn => {
            btn.onclick = () => {
                const p   = btn.dataset.prod;
                const idx = parseInt(btn.dataset.idx);
                delete sedesConfig[idx].productos[p];
                const sedeRT = sedes.find(s => s.cfgIndex === idx);
                if(sedeRT) { delete sedeRT.inventario[p]; const li=document.getElementById(`${sedeRT.id}-item-${CSS.escape(p)}`); if(li) li.remove(); updateSedeUI(sedeRT); }
                render();
            };
        });

        document.getElementById('btn-add-prod').onclick = () => {
            const sel  = document.getElementById('panel-new-prod');
            const prod = sel.value;
            if(!prod) return;
            sedesConfig[selectedSedeIdx].productos[prod] = qtyMax;
            const sedeRT = sedes.find(s => s.cfgIndex === selectedSedeIdx);
            if(sedeRT) {
                sedeRT.inventario[prod] = qtyMax;
                const list = document.getElementById(`${sedeRT.id}-invlist`);
                if(list) { const li=document.createElement('li'); li.className='inv-item high'; li.id=`${sedeRT.id}-item-${CSS.escape(prod)}`; li.innerHTML=`<span>${prod}</span> <span class="qty">${qtyMax}</span>`; list.appendChild(li); }
                updateSedeUI(sedeRT);
            }
            render();
        };
    }
    render();
}

// =====================================================================
// PANEL: NODOS — días de validación + pedidos por sede (acordeón)
// =====================================================================
function renderNodosPanel(body) {
    let selectedNodoIdx = 0;
    let expandedSedeId  = null;

    function render() {
        const cfg = nodosConfig[selectedNodoIdx];
        const nodoRT = nodos[selectedNodoIdx];
        const ordersLog = nodoRT ? nodoRT.ordersLog : [];

        // Agrupar pedidos por sede
        const bySedeMap = {};
        ordersLog.forEach(order => {
            if(!bySedeMap[order.sedeId]) bySedeMap[order.sedeId] = { sedeName: order.sedeName, orders: [] };
            bySedeMap[order.sedeId].orders.push(order);
        });

        const sedesDeNodo = sedes.filter(s => s.target === `nodo-${selectedNodoIdx}`);
        const totalPedidos = nodoRT ? nodoRT.ordersReceived : 0;

        body.innerHTML = `
            <div class="config-section">
                <h3>Seleccionar Nodo</h3>
                <select class="config-select-sede" id="panel-nodo-select">
                    ${nodosConfig.map((n,i) => `<option value="${i}" ${i===selectedNodoIdx?'selected':''}>${n.name}</option>`).join('')}
                </select>
            </div>

            <div class="config-section">
                <h3>Configuración de Proceso</h3>
                <div class="config-field">
                    <label>Días de validación</label>
                    <input class="field-input" type="number" min="1" max="30" id="panel-nodo-dias" value="${cfg.diasValidacion}">
                </div>
                <button class="config-apply-btn" id="btn-apply-nodo" data-tooltip="Aplicar nuevo período de validación de pedidos">
                    <i class="fas fa-save"></i> Aplicar
                </button>
            </div>

            <div class="config-section">
                <h3>Sedes Asignadas (${sedesDeNodo.length})</h3>
                <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:12px;">
                    ${sedesDeNodo.map(s => `
                        <div class="config-field" style="padding:7px 12px;">
                            <span style="font-weight:700;font-size:0.78rem;">${s.name}</span>
                            <span class="sede-loc-badge">${sedesConfig[s.cfgIndex].loc}</span>
                        </div>
                    `).join('')}
                </div>
            </div>

            <div class="config-section">
                <h3>Pedidos Recibidos — ${totalPedidos} en total</h3>
                ${Object.keys(bySedeMap).length === 0
                    ? `<p style="font-size:0.8rem;color:#66788a;text-align:center;padding:20px 0"><i class="fas fa-inbox"></i><br>Sin pedidos aún.<br>Los pedidos se generan en el día 18 de cada mes.</p>`
                    : `<div class="orders-accordion" id="orders-accordion-nodo">
                        ${Object.entries(bySedeMap).map(([sedeId, data]) => {
                            const isExpanded = expandedSedeId === sedeId;
                            const lastOrder  = data.orders[data.orders.length-1];
                            const nonZero    = Object.entries(lastOrder.productos).filter(([,q])=>q>0);
                            return `
                            <div class="order-accordion-item">
                                <button class="order-accordion-header" data-sede-id="${sedeId}">
                                    <div>
                                        <div style="font-weight:800;font-size:0.82rem;">${data.sedeName}</div>
                                        <div style="font-size:0.7rem;color:#66788a;">${data.orders.length} pedido(s) — último: Mes ${lastOrder.mes}</div>
                                    </div>
                                    <i class="fas fa-chevron-${isExpanded?'up':'down'}" style="flex-shrink:0;color:#66788a;font-size:0.8rem;"></i>
                                </button>
                                ${isExpanded ? `
                                <div class="order-accordion-body">
                                    <div class="order-acc-meta">
                                        Último pedido — Mes ${lastOrder.mes} | ${nonZero.length} productos pedidos
                                    </div>
                                    <div class="order-prod-list">
                                        ${nonZero.map(([p,q]) => `
                                            <div class="order-prod-row">
                                                <span class="order-prod-name" title="${p}">${p}</span>
                                                <span class="order-count">${q} u.</span>
                                            </div>
                                        `).join('')}
                                    </div>
                                    ${data.orders.length > 1 ? `
                                    <div class="order-history-title">Todos los pedidos (${data.orders.length})</div>
                                    <div style="display:flex;flex-direction:column;gap:3px;">
                                        ${data.orders.map((o, oi) => `
                                            <div style="font-size:0.72rem;color:#66788a;background:#f8fbff;border-radius:6px;padding:5px 9px;border:1px solid var(--primary-light);">
                                                <strong>Pedido #${oi+1}</strong> — Mes ${o.mes} — ${Object.values(o.productos).reduce((a,b)=>a+b,0)} unidades totales
                                            </div>
                                        `).join('')}
                                    </div>` : ''}
                                </div>` : ''}
                            </div>`;
                        }).join('')}
                    </div>`
                }
            </div>
        `;

        // Events
        document.getElementById('panel-nodo-select').onchange = e => { selectedNodoIdx=parseInt(e.target.value); expandedSedeId=null; render(); };

        document.getElementById('btn-apply-nodo').onclick = () => {
            const dias = parseInt(document.getElementById('panel-nodo-dias').value);
            if(dias>0) {
                nodosConfig[selectedNodoIdx].diasValidacion = dias;
                const nRT = nodos[selectedNodoIdx];
                if(nRT) nRT.elem.innerHTML = buildNodoCardHTML(nRT.id, nodosConfig[selectedNodoIdx].name, dias);
                showToast(`Días de validación: ${dias}`);
            }
        };

        // Acordeón de pedidos por sede
        const accordion = document.getElementById('orders-accordion-nodo');
        if(accordion) {
            accordion.addEventListener('click', e => {
                const header = e.target.closest('.order-accordion-header');
                if(header) {
                    const sid = header.dataset.sedeId;
                    expandedSedeId = expandedSedeId === sid ? null : sid;
                    render();
                }
            });
        }
    }
    render();
}

// =====================================================================
// PANEL: CENTRO DE COSTOS — días + histórico global de todos los pedidos
// =====================================================================
function renderCentroPanel(body) {
    let expandedSedeId = null;

    // Agregar todos los pedidos de todos los nodos
    function getAllOrdersBySedeMap() {
        const map = {};
        nodos.forEach(n => {
            n.ordersLog.forEach(o => {
                if(!map[o.sedeId]) map[o.sedeId] = { sedeName: o.sedeName, orders: [], nodoId: n.id };
                map[o.sedeId].orders.push({...o, nodoId: n.id});
            });
        });
        return map;
    }

    function render() {
        const bySedeMap = getAllOrdersBySedeMap();
        const totalOrdenesGlobal = nodos.reduce((acc,n) => acc + n.ordersReceived, 0);

        body.innerHTML = `
            <div class="config-section">
                <h3>Parámetros del Centro de Costos</h3>
                <div class="config-field">
                    <label>Días de procesamiento</label>
                    <input class="field-input" type="number" min="1" max="60" id="panel-centro-dias" value="${centroCostosConfig.diasProcesamiento}">
                </div>
                <p style="font-size:0.73rem;color:#66788a;line-height:1.4;margin-bottom:8px;">Tiempo que tarda la Administración Central en procesar una orden de compra antes de enviarla al proveedor.</p>
                <button class="config-apply-btn" id="btn-apply-centro" data-tooltip="Guardar días de procesamiento del Centro de Costos">
                    <i class="fas fa-save"></i> Aplicar
                </button>
            </div>

            <div class="config-section">
                <h3>Estadísticas Globales</h3>
                <div class="config-field"><label>Total órdenes procesadas</label><span style="font-weight:800;color:var(--primary)">${totalOrdenesGlobal}</span></div>
                <div class="config-field"><label>Sedes activas</label><span style="font-weight:800;color:var(--primary)">${sedes.length}</span></div>
                <div class="config-field"><label>Nodos validadores</label><span style="font-weight:800;color:var(--primary)">${nodos.length}</span></div>
                <div class="config-field"><label>Meses transcurridos</label><span style="font-weight:800;color:var(--primary)">${valMonth.innerText} / 6</span></div>
            </div>

            <div class="config-section">
                <h3>Histórico de Pedidos por Sede (${Object.keys(bySedeMap).length} sedes)</h3>
                ${Object.keys(bySedeMap).length === 0
                    ? `<p style="font-size:0.8rem;color:#66788a;text-align:center;padding:20px 0"><i class="fas fa-inbox"></i><br>Sin pedidos procesados aún.</p>`
                    : `<div class="orders-accordion" id="orders-accordion-centro">
                        ${Object.entries(bySedeMap).map(([sedeId, data]) => {
                            const isExpanded = expandedSedeId === sedeId;
                            const lastOrder  = data.orders[data.orders.length-1];
                            const nonZero    = Object.entries(lastOrder.productos).filter(([,q])=>q>0);
                            const totalUnidades = data.orders.reduce((acc,o) => acc + Object.values(o.productos).reduce((a,b)=>a+b,0), 0);
                            return `
                            <div class="order-accordion-item">
                                <button class="order-accordion-header" data-sede-id="${sedeId}">
                                    <div>
                                        <div style="font-weight:800;font-size:0.82rem;">${data.sedeName}</div>
                                        <div style="font-size:0.7rem;color:#66788a;">${data.orders.length} pedido(s) — ${totalUnidades} u. totales</div>
                                    </div>
                                    <i class="fas fa-chevron-${isExpanded?'up':'down'}" style="flex-shrink:0;color:#66788a;font-size:0.8rem;"></i>
                                </button>
                                ${isExpanded ? `
                                <div class="order-accordion-body">
                                    <div class="order-acc-meta">Último pedido — Mes ${lastOrder.mes} | ${nonZero.length} productos</div>
                                    <div class="order-prod-list">
                                        ${nonZero.slice(0,60).map(([p,q]) => `
                                            <div class="order-prod-row">
                                                <span class="order-prod-name" title="${p}">${p}</span>
                                                <span class="order-count">${q} u.</span>
                                            </div>
                                        `).join('')}
                                        ${nonZero.length>60?`<div style="font-size:0.7rem;color:#66788a;text-align:center;padding:4px;">... y ${nonZero.length-60} más</div>`:''}
                                    </div>
                                    <div class="order-history-title">Resumen de todos los pedidos</div>
                                    <div style="display:flex;flex-direction:column;gap:3px;">
                                        ${data.orders.map((o,oi) => {
                                            const nodoName = nodosConfig[nodos.findIndex(n=>n.id===o.nodoId)]?.name || o.nodoId;
                                            return `<div style="font-size:0.72rem;color:#66788a;background:#f8fbff;border-radius:6px;padding:5px 9px;border:1px solid var(--primary-light);">
                                                <strong>Pedido #${oi+1}</strong> — Mes ${o.mes} — Nodo: ${nodoName} — ${Object.values(o.productos).reduce((a,b)=>a+b,0)} u.
                                            </div>`;
                                        }).join('')}
                                    </div>
                                </div>` : ''}
                            </div>`;
                        }).join('')}
                    </div>`
                }
            </div>
        `;

        document.getElementById('btn-apply-centro').onclick = () => {
            const dias = parseInt(document.getElementById('panel-centro-dias').value);
            if(dias>0) { centroCostosConfig.diasProcesamiento=dias; document.getElementById('centro-dias').textContent=dias; showToast(`Días procesamiento: ${dias}`); }
        };

        const accordion = document.getElementById('orders-accordion-centro');
        if(accordion) {
            accordion.addEventListener('click', e => {
                const header = e.target.closest('.order-accordion-header');
                if(header) { expandedSedeId = expandedSedeId === header.dataset.sedeId ? null : header.dataset.sedeId; render(); }
            });
        }
    }
    render();
}

// =====================================================================
// PANEL: PROVEEDORES
// =====================================================================
function renderProveedoresPanel(body) {
    body.innerHTML = `
        <div class="config-section">
            <h3>Parámetros de Entrega</h3>
            <div class="config-field">
                <label>Días de entrega</label>
                <input class="field-input" type="number" min="1" max="90" id="panel-prov-dias" value="${proveedorConfig.diasEntrega}">
            </div>
            <p style="font-size:0.73rem;color:#66788a;line-height:1.4;margin-bottom:8px;">Tiempo que los proveedores estratégicos tardan en despachar insumos hacia el Centro de Costos.</p>
            <button class="config-apply-btn" id="btn-apply-prov" data-tooltip="Guardar días de entrega del proveedor">
                <i class="fas fa-save"></i> Aplicar
            </button>
        </div>
        <div class="config-section">
            <h3>Información del Proveedor</h3>
            <div class="config-field"><label>Tipo</label><span style="font-weight:800;color:var(--secondary)">Estratégico Regional</span></div>
            <div class="config-field"><label>Cobertura</label><span style="font-weight:800;color:var(--primary)">Córdoba + Sucre</span></div>
            <div class="config-field"><label>SKUs disponibles</label><span style="font-weight:800;color:var(--primary)">${productosGlobales.length}</span></div>
            <div class="config-field"><label>Días de procesamiento CC</label><span style="font-weight:800;color:var(--primary)">${centroCostosConfig.diasProcesamiento}</span></div>
        </div>
    `;
    document.getElementById('btn-apply-prov').onclick = () => {
        const dias = parseInt(document.getElementById('panel-prov-dias').value);
        if(dias>0) { proveedorConfig.diasEntrega=dias; document.getElementById('proveedor-dias').textContent=dias; showToast(`Días de entrega: ${dias}`); }
    };
}

// =====================================================================
// TOAST NOTIFICATION
// =====================================================================
function showToast(msg) {
    let toast = document.getElementById('toast-msg');
    if(!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-msg';
        toast.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:var(--success);color:#fff;padding:10px 24px;border-radius:30px;font-weight:700;font-size:0.85rem;box-shadow:0 4px 15px rgba(0,0,0,0.15);z-index:9999;opacity:0;transition:opacity 0.3s;white-space:nowrap;`;
        document.body.appendChild(toast);
    }
    toast.textContent = '✓ ' + msg;
    toast.style.opacity = '1';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => { toast.style.opacity='0'; }, 2500);
}

// =====================================================================
// SETUP
// =====================================================================
initData();
window.addEventListener('resize', drawConnections);
setTimeout(drawConnections, 800);

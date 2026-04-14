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
// Por sede: nombre, región, productos activos (nombre->qty), pacientes, maxPacientesDia
let sedesConfig = [];
for(let i = 0; i < numSedes; i++) {
    const loc = i < 11 ? 'CÓR' : 'SUC';
    const productosIniciales = {};
    productosGlobales.forEach(p => productosIniciales[p] = qtyMax);
    sedesConfig.push({
        name: `Sede ${i+1} (${loc})`,
        loc,
        productos: productosIniciales,  // nombre -> stock actual
        maxPacientesDia: 15            // editable
    });
}

// Por nodo
let nodosConfig = [
    { name: 'Nodo Validador 1', diasValidacion: 2 },
    { name: 'Nodo Validador 2', diasValidacion: 2 },
    { name: 'Nodo Validador 3', diasValidacion: 2 },
    { name: 'Nodo Validador 4', diasValidacion: 2 }
];

// Centro costos / proveedor
let centroCostosConfig = { diasProcesamiento: 3 };
let proveedorConfig    = { diasEntrega: 5 };

// Variables de tiempo
let currentTick = 0;
const maxTicks  = 600;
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
// INIT — construye las tarjetas a partir de sedesConfig / nodosConfig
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

        // Clonar inventario desde config
        const inv = Object.assign({}, cfg.productos);

        const div = document.createElement('div');
        div.className = 'node-card sede';
        div.id = id;
        div.innerHTML = buildSedeCardHTML(id, cfg.name, inv);
        sedesContainer.appendChild(div);

        sedes.push({
            id, target: nodoAsignado, inventario: inv,
            pedidoEnCamino: {}, pacientes: 0, elem: div,
            name: cfg.name, cfgIndex: i
        });
    });

    nodosConfig.forEach((cfg, i) => {
        const id = `nodo-${i}`;
        const div = document.createElement('div');
        div.className = 'node-card nodo';
        div.id = id;
        div.innerHTML = buildNodoCardHTML(id, cfg.name, cfg.diasValidacion);
        nodosContainer.appendChild(div);
        nodos.push({ id, elem: div, ordersReceived: 0, cfgIndex: i });
    });

    // Sync dias displays in header columns
    document.getElementById('centro-dias').textContent   = centroCostosConfig.diasProcesamiento;
    document.getElementById('proveedor-dias').textContent = proveedorConfig.diasEntrega;
}

function buildSedeCardHTML(id, name, inv) {
    const productos = Object.keys(inv);
    return `
        <div class="title-row">
            <span class="title">${name}</span>
            <span class="pacientes-badge" title="Pacientes Atendidos" id="${id}-pacientes"><i class="fas fa-user-injured"></i> 0</span>
        </div>
        <div class="inventory-header">
            <span>Inventario (${productos.length} Prod.)</span>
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
            Validación de Pedidos: <span class="val" style="color:var(--text-header);font-weight:900" id="${id}-pedidos">0</span>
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
        drawSVGLine(s.elem, tgt, '#9fb9cc', 'path-sede-nodo');
    });
    nodos.forEach(n => drawSVGLine(n.elem, centro, '#9fb9cc', 'path-nodo-centro'));
    drawSVGLine(centro, proveedor, '#9fb9cc', 'path-centro-prov');
}

// =====================================================================
// UPDATE UI DE SEDE
// =====================================================================
function updateSedeUI(sede) {
    document.getElementById(`${sede.id}-pacientes`).innerHTML = `<i class="fas fa-user-injured"></i> ${sede.pacientes}`;
    let deficitExtreme = false, anyLow = false, itemsInAlert = 0;

    const productos = Object.keys(sede.inventario);
    productos.forEach(p => {
        const key = `${sede.id}-item-${CSS.escape(p)}`;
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
// PARTICLES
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
        const currentToRect = toElem.getBoundingClientRect();
        const endX = currentToRect.left - mainRect.left + currentToRect.width/2;
        const endY = currentToRect.top  - mainRect.top + scrollTop + currentToRect.height/2;
        particle.style.left = `${endX}px`;
        particle.style.top  = `${endY}px`;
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
    const cfg = sedesConfig[sede.cfgIndex];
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
// GAME TICK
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

    if(dayOfMonth === 18 && hour === 1) startRestockProcess();
}

function startRestockProcess() {
    sedes.forEach(s => {
        const productos = Object.keys(s.inventario);
        productos.forEach(p => {
            s.pedidoEnCamino[p] = qtyMax - s.inventario[p];
            if(s.pedidoEnCamino[p] < 0) s.pedidoEnCamino[p] = 0;
        });
        sendParticle(s.id, s.target, 'info', '<i class="fas fa-file-medical"></i>', () => {
            const n = nodos.find(nodo => nodo.id === s.target);
            n.ordersReceived++;
            document.getElementById(`${n.id}-pedidos`).innerText = n.ordersReceived;
        });
    });
    const delay = baseTickMs / speedMultiplier;
    setTimeout(() => { nodos.forEach(n => sendParticle(n.id, centro.id, 'info', '<i class="fas fa-envelope-open-text"></i>')); }, delay * 3);
    setTimeout(() => { sendParticle(centro.id, proveedor.id, 'info', '<i class="fas fa-credit-card"></i>'); }, delay * 6);
    setTimeout(() => {
        sendParticle(proveedor.id, centro.id, 'merch', '<i class="fas fa-box"></i>', () => {
            nodos.forEach(n => {
                sendParticle(centro.id, n.id, 'merch', '<i class="fas fa-boxes"></i>', () => {
                    const sedesDeNodo = sedes.filter(s => s.target === n.id);
                    sedesDeNodo.forEach(s => {
                        sendParticle(n.id, s.id, 'merch', '<i class="fas fa-truck-loading"></i>', () => {
                            const productos = Object.keys(s.inventario);
                            productos.forEach(p => {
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
    document.querySelector('.modal-title').innerText = 'Cierre Trimestral - Medisinu';
    document.querySelector('.modal-content p').innerText = 'Resumen de eficiencia del catálogo de productos.';

    sedes.forEach(s => {
        const productos = Object.keys(s.inventario);
        let criticosDesc = [], totalQty = 0;
        productos.forEach(p => {
            if(s.inventario[p] <= 0) criticosDesc.push(p);
            totalQty += s.inventario[p];
        });
        const critHTML   = criticosDesc.length > 0 ? `<span class="text-danger">${criticosDesc.length} SKUs en Cero</span>` : 'Sin quiebres';
        const avgStock   = (totalQty / productos.length).toFixed(1);
        const efficiency = ((totalQty / (productos.length * qtyMax)) * 100).toFixed(1);
        tbody.innerHTML += `
            <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.pacientes}</td>
                <td>${critHTML}</td>
                <td><span class="text-success">${efficiency}%</span> (Prom: ${avgStock}u)</td>
            </tr>`;
    });
    document.getElementById('reportModal').style.display = 'block';
}

// =====================================================================
// CONTROL DE SIMULACION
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

document.getElementById('btn-simulate').addEventListener('click', () => {
    if(simuladorActivo) pauseSimulation(); else startSimulation();
});
document.getElementById('btn-burst').addEventListener('click', () => {
    sedes.forEach(s => { for(let i=0; i<15; i++) processAtenderPaciente(s); });
});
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
    valMonth.innerText = '1'; valWeek.innerText = '1'; valDay.innerText = '1'; valHour.innerText = '1';
    setTimeout(drawConnections, 400);
});
document.getElementById('close-modal').addEventListener('click', () => { document.getElementById('reportModal').style.display = 'none'; });
document.getElementById('btn-kpi').addEventListener('click', showKPIReport);
document.addEventListener('keydown', e => { if(e.key.toLowerCase() === 'g') showKPIReport(); });
document.getElementById('close-kpi').addEventListener('click', () => { document.getElementById('kpiModal').style.display = 'none'; });

// =====================================================================
// KPI MODAL + CHARTS
// =====================================================================
let chartGlobalNivelServicio = null, chartGlobalQuiebres = null;
let chartSedeInventario = null, chartSedeDistribucion = null;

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
    Chart.defaults.color       = '#33475b';
    Chart.defaults.font.family = 'Inter';

    if(view === 'global') {
        globalDash.style.display = 'block';
        sedeDash.style.display   = 'none';
        let totalPacientes = 0, totalQuiebres = 0, sumaServiceLevel = 0;
        let sedesNames = [], sedesServiceLevels = [], sedesQuiebres = [];
        sedes.forEach(s => {
            totalPacientes += s.pacientes;
            const productos = Object.keys(s.inventario);
            let stockOuts = 0;
            productos.forEach(p => { if(s.inventario[p] <= 0) { stockOuts++; totalQuiebres++; } });
            const sl = (100 - ((stockOuts / Math.max(1, productos.length)) * 100)).toFixed(1);
            sumaServiceLevel += parseFloat(sl);
            sedesNames.push(s.name.replace(' (CÓR)','').replace(' (SUC)',''));
            sedesServiceLevels.push(sl);
            sedesQuiebres.push(stockOuts);
        });
        document.getElementById('kpi-gl-pacientes').innerText  = totalPacientes;
        document.getElementById('kpi-gl-servicio').innerText   = (sumaServiceLevel / sedes.length).toFixed(1) + '%';
        document.getElementById('kpi-gl-quiebres').innerText   = totalQuiebres;
        document.getElementById('kpi-gl-sobrestock').innerText = 'Análisis SKUs';

        const ctxS = document.getElementById('chartGlobalNivelServicio').getContext('2d');
        chartGlobalNivelServicio = new Chart(ctxS, {
            type: 'bar',
            data: { labels: sedesNames, datasets: [{ label: 'Nivel de Servicio (%)', data: sedesServiceLevels, backgroundColor: 'rgba(0,86,179,0.4)', borderColor: '#0056b3', borderWidth: 1 }] },
            options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { title: { display: true, text: 'Nivel de Servicio por Sede' } } }
        });
        const ctxQ = document.getElementById('chartGlobalQuiebres').getContext('2d');
        chartGlobalQuiebres = new Chart(ctxQ, {
            type: 'line',
            data: { labels: sedesNames, datasets: [{ label: 'Productos en Quiebre', data: sedesQuiebres, backgroundColor: 'rgba(220,53,69,0.2)', borderColor: '#dc3545', fill: true }] },
            options: { responsive: true, scales: { y: { beginAtZero: true } }, plugins: { title: { display: true, text: 'Quiebres Totales por Sede' } } }
        });
    } else {
        globalDash.style.display = 'none';
        sedeDash.style.display   = 'block';
        const s = sedes.find(sd => sd.id === view);
        const productos = Object.keys(s.inventario);
        let stockOuts = 0, sumStock = 0, stockStatusCount = { critico: 0, normal: 0, sobrestock: 0 }, top5Critical = [];
        productos.forEach(p => {
            const val = s.inventario[p]; sumStock += val;
            if(val <= 0)     { stockOuts++; stockStatusCount.critico++; }
            else if(val >= 80){ stockStatusCount.sobrestock++; }
            else              { stockStatusCount.normal++; }
            top5Critical.push({ name: p, val });
        });
        top5Critical.sort((a,b) => a.val - b.val);
        const top5 = top5Critical.slice(0, 10);
        const serviceLevel  = (100 - ((stockOuts / Math.max(1, productos.length)) * 100)).toFixed(1);
        const stockPromedio = (sumStock / Math.max(1, productos.length)).toFixed(1);
        const rotacion      = sumStock > 0 ? (s.pacientes / sumStock).toFixed(2) : '0.00';
        document.getElementById('kpi-sd-pacientes').innerText = s.pacientes;
        document.getElementById('kpi-sd-servicio').innerText  = serviceLevel + '%';
        document.getElementById('kpi-sd-stock').innerText     = stockPromedio;
        document.getElementById('kpi-sd-rotacion').innerText  = rotacion;

        const ctxI = document.getElementById('chartSedeInventario').getContext('2d');
        chartSedeInventario = new Chart(ctxI, {
            type: 'bar',
            data: { labels: top5.map(x => x.name), datasets: [{ label: 'Stock Crítico (Top 10)', data: top5.map(x => x.val), backgroundColor: 'rgba(220,53,69,0.7)' }] },
            options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { title: { display: true, text: 'Top 10 Productos con Menor Stock' } } }
        });
        const ctxD = document.getElementById('chartSedeDistribucion').getContext('2d');
        chartSedeDistribucion = new Chart(ctxD, {
            type: 'doughnut',
            data: { labels: ['Crítico/Quiebre', 'Normal', 'Sobrestock'], datasets: [{ data: [stockStatusCount.critico, stockStatusCount.normal, stockStatusCount.sobrestock], backgroundColor: ['#dc3545','#0056b3','#28a745'] }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { title: { display: true, text: 'Distribución de SKUs' } } }
        });
    }
}

// =====================================================================
// EXPORTAR PDF  (requiere jsPDF + autotable cargados en HTML)
// =====================================================================
document.getElementById('btn-export-pdf').addEventListener('click', exportPDF);

function exportPDF() {
    const { jsPDF } = window.jspdf;
    if(!jsPDF) { alert('Librería PDF no disponible. Verifique conexión a Internet.'); return; }
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

    // ----- Portada / KPIs globales -----
    doc.setFillColor(30, 38, 109);
    doc.rect(0, 0, 297, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16); doc.setFont('helvetica', 'bold');
    doc.text('MEDISINU — Reporte de Inventario y Estadísticas', 148, 11, { align: 'center' });
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    doc.text(`Generado: ${new Date().toLocaleString('es-CO')}  |  Tick: ${currentTick} / ${maxTicks}  |  Mes: ${valMonth.innerText}  Semana: ${valWeek.innerText}  Día: ${valDay.innerText}  Hora: ${valHour.innerText}`, 148, 18, { align: 'center' });

    doc.setTextColor(30, 38, 109);
    doc.setFontSize(13); doc.setFont('helvetica', 'bold');
    doc.text('1. KPIs Globales', 14, 35);

    let totalPacientes = 0, totalQuiebres = 0, sumaServiceLevel = 0;
    sedes.forEach(s => {
        totalPacientes += s.pacientes;
        const prods = Object.keys(s.inventario);
        let so = 0;
        prods.forEach(p => { if(s.inventario[p] <= 0) { so++; totalQuiebres++; } });
        sumaServiceLevel += (100 - ((so / Math.max(1, prods.length)) * 100));
    });
    const avgSL = (sumaServiceLevel / sedes.length).toFixed(1);

    doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.setTextColor(51,71,91);
    doc.text(`Pacientes Totales: ${totalPacientes}`, 14, 44);
    doc.text(`Nivel de Servicio Promedio: ${avgSL}%`, 80, 44);
    doc.text(`Quiebres de Stock Totales: ${totalQuiebres}`, 180, 44);

    // ----- Tabla por sede -----
    doc.setFontSize(13); doc.setFont('helvetica', 'bold'); doc.setTextColor(30,38,109);
    doc.text('2. Resumen por Unidad Médica', 14, 56);

    const tableRows = sedes.map(s => {
        const prods = Object.keys(s.inventario);
        let totalQty = 0, stockOuts = 0;
        prods.forEach(p => {
            totalQty += s.inventario[p];
            if(s.inventario[p] <= 0) stockOuts++;
        });
        const sl  = (100 - ((stockOuts / Math.max(1, prods.length)) * 100)).toFixed(1);
        const avg = (totalQty / Math.max(1, prods.length)).toFixed(1);
        const eff = ((totalQty / (prods.length * qtyMax)) * 100).toFixed(1);
        return [s.name, s.pacientes, prods.length, stockOuts, `${sl}%`, `${avg} u`, `${eff}%`];
    });

    doc.autoTable({
        startY: 60,
        head: [['Unidad Médica', 'Pacientes', 'Productos Activos', 'Quiebres', 'Nivel Servicio', 'Stock Prom.', 'Eficiencia']],
        body: tableRows,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [30, 38, 109], textColor: 255, fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [240, 247, 255] },
        margin: { left: 14, right: 14 }
    });

    // ----- Inventario actual por sede (segunda páigna) -----
    doc.addPage('landscape');
    doc.setFillColor(30, 38, 109);
    doc.rect(0, 0, 297, 18, 'F');
    doc.setTextColor(255,255,255); doc.setFontSize(13); doc.setFont('helvetica','bold');
    doc.text('3. Estado de Inventario por Sede (Momento actual)', 148, 12, { align: 'center' });
    let yPos = 24;

    sedes.forEach((s, si) => {
        if(yPos > 170) { doc.addPage('landscape'); yPos = 14; }
        doc.setFontSize(10); doc.setFont('helvetica','bold'); doc.setTextColor(30,38,109);
        doc.text(`${s.name}  |  Pacientes: ${s.pacientes}`, 14, yPos);
        yPos += 4;

        const prods = Object.keys(s.inventario);
        const invRows = prods.map(p => {
            const qty = s.inventario[p];
            const estado = qty <= 0 ? 'CRÍTICO' : qty < limitReordenLocal ? 'Bajo' : qty >= 80 ? 'Alto' : 'Normal';
            return [p, qty, estado];
        });

        doc.autoTable({
            startY: yPos,
            head: [['Producto', 'Stock Actual', 'Estado']],
            body: invRows,
            styles: { fontSize: 7, cellPadding: 2 },
            headStyles: { fillColor: [0, 86, 179], textColor: 255, fontStyle: 'bold', fontSize: 7 },
            alternateRowStyles: { fillColor: [248,251,255] },
            margin: { left: 14, right: 14 },
            didParseCell(data) {
                if(data.column.index === 2 && data.section === 'body') {
                    if(data.cell.raw === 'CRÍTICO')    data.cell.styles.textColor = [220,53,69];
                    else if(data.cell.raw === 'Bajo')  data.cell.styles.textColor = [243,156,18];
                    else if(data.cell.raw === 'Alto')  data.cell.styles.textColor = [40,167,69];
                }
            }
        });
        yPos = doc.lastAutoTable.finalY + 8;
    });

    doc.save(`Medisinu_Inventario_Mes${valMonth.innerText}_Semana${valWeek.innerText}_Dia${valDay.innerText}.pdf`);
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
// CONFIG PANEL — OPEN / CLOSE
// =====================================================================
let currentPanel = null;

function openPanel(type) {
    currentPanel = type;
    const panel   = document.getElementById('config-panel');
    const overlay = document.getElementById('config-overlay');
    const body    = document.getElementById('config-panel-body');
    const title   = document.getElementById('config-panel-title');

    // Highlight active nav btn
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    const navItem = document.getElementById(`nav-${type}`);
    if(navItem) navItem.querySelector('.nav-btn').classList.add('active');

    switch(type) {
        case 'sedes':       title.textContent = '⚕ Unidades Médicas'; renderSedesPanel(body); break;
        case 'nodos':       title.textContent = '🔵 Nodos Validadores'; renderNodosPanel(body); break;
        case 'centro':      title.textContent = '🏥 Centro de Costos'; renderCentroPanel(body); break;
        case 'proveedores': title.textContent = '🚛 Proveedores'; renderProveedoresPanel(body); break;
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
// PANEL: SEDES — editar productos, cantidades y pacientes por día
// =====================================================================
function renderSedesPanel(body) {
    let selectedSedeIdx = 0;

    function render() {
        const cfg = sedesConfig[selectedSedeIdx];
        const productosActivos = Object.keys(cfg.productos);

        // Productos no incluidos: pueden añadirse
        const productosDisponibles = productosGlobales.filter(p => !cfg.productos.hasOwnProperty(p));

        body.innerHTML = `
            <div class="config-section">
                <h3>Seleccionar Unidad</h3>
                <select class="config-select-sede" id="panel-sede-select">
                    ${sedesConfig.map((s,i) => `<option value="${i}" ${i===selectedSedeIdx?'selected':''}>${s.name}</option>`).join('')}
                </select>
            </div>
            <div class="config-section">
                <h3>Pacientes por Día (máx.)</h3>
                <div class="config-field">
                    <label>Máx. pacientes/día</label>
                    <input class="field-input" type="number" min="1" max="200" id="panel-max-pacientes" value="${cfg.maxPacientesDia}">
                </div>
                <button class="config-apply-btn" id="btn-apply-pacientes" style="margin-top:8px;">
                    <i class="fas fa-save"></i> Aplicar
                </button>
            </div>
            <div class="config-section">
                <h3>Inventario Activo (${productosActivos.length} productos)</h3>
                <div class="config-products-list" id="panel-prod-list">
                    ${productosActivos.map(p => `
                        <div class="config-product-row" id="prow-${CSS.escape(p)}">
                            <span class="prod-name" title="${p}">${p}</span>
                            <input class="prod-qty" type="number" min="0" max="999" value="${cfg.productos[p]}" data-prod="${p}" data-idx="${selectedSedeIdx}">
                            <button class="btn-remove-prod" data-prod="${p}" data-idx="${selectedSedeIdx}" title="Eliminar producto">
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
                    <button class="btn-add-prod" id="btn-add-prod"><i class="fas fa-plus"></i> Añadir</button>
                </div>
                <button class="config-apply-btn" id="btn-apply-inv"><i class="fas fa-save"></i> Guardar Cantidades</button>
            </div>
        `;

        // Events
        document.getElementById('panel-sede-select').onchange = e => {
            selectedSedeIdx = parseInt(e.target.value);
            render();
        };
        document.getElementById('btn-apply-pacientes').onclick = () => {
            const val = parseInt(document.getElementById('panel-max-pacientes').value);
            if(val > 0) { sedesConfig[selectedSedeIdx].maxPacientesDia = val; showToast('Pacientes/día actualizado'); }
        };
        document.getElementById('btn-apply-inv').onclick = () => {
            document.querySelectorAll('.prod-qty').forEach(inp => {
                const p   = inp.dataset.prod;
                const idx = parseInt(inp.dataset.idx);
                const qty = parseInt(inp.value);
                if(!isNaN(qty) && qty >= 0) {
                    sedesConfig[idx].productos[p] = qty;
                    // Actualizar runtime si existe
                    const sedeRuntime = sedes.find(s => s.cfgIndex === idx);
                    if(sedeRuntime && sedeRuntime.inventario.hasOwnProperty(p)) {
                        sedeRuntime.inventario[p] = qty;
                        updateSedeUI(sedeRuntime);
                    }
                }
            });
            showToast('Inventario actualizado');
        };
        document.querySelectorAll('.btn-remove-prod').forEach(btn => {
            btn.onclick = () => {
                const p   = btn.dataset.prod;
                const idx = parseInt(btn.dataset.idx);
                delete sedesConfig[idx].productos[p];
                const sedeRuntime = sedes.find(s => s.cfgIndex === idx);
                if(sedeRuntime) {
                    delete sedeRuntime.inventario[p];
                    // Rebuild list UI
                    const list = document.getElementById(`${sedeRuntime.id}-invlist`);
                    const li = document.getElementById(`${sedeRuntime.id}-item-${CSS.escape(p)}`);
                    if(li) li.remove();
                    updateSedeUI(sedeRuntime);
                }
                render();
            };
        });
        document.getElementById('btn-add-prod').onclick = () => {
            const sel  = document.getElementById('panel-new-prod');
            const prod = sel.value;
            if(!prod) return;
            const idx  = selectedSedeIdx;
            sedesConfig[idx].productos[prod] = qtyMax;
            const sedeRuntime = sedes.find(s => s.cfgIndex === idx);
            if(sedeRuntime) {
                sedeRuntime.inventario[prod] = qtyMax;
                // add LI to runtime card
                const list = document.getElementById(`${sedeRuntime.id}-invlist`);
                if(list) {
                    const li = document.createElement('li');
                    li.className = 'inv-item high';
                    li.id = `${sedeRuntime.id}-item-${CSS.escape(prod)}`;
                    li.innerHTML = `<span>${prod}</span> <span class="qty">${qtyMax}</span>`;
                    list.appendChild(li);
                }
                updateSedeUI(sedeRuntime);
            }
            render();
        };
    }
    render();
}

// =====================================================================
// PANEL: NODOS — días de validación + historial de órdenes
// =====================================================================
function renderNodosPanel(body) {
    let selectedNodoIdx = 0;

    function render() {
        const cfg = nodosConfig[selectedNodoIdx];
        const nodoRuntime = nodos[selectedNodoIdx];
        const ordersCount = nodoRuntime ? nodoRuntime.ordersReceived : 0;
        const sedesDeNodo = sedes.filter(s => s.target === `nodo-${selectedNodoIdx}`);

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
                <button class="config-apply-btn" id="btn-apply-nodo">
                    <i class="fas fa-save"></i> Aplicar
                </button>
            </div>
            <div class="config-section">
                <h3>Historial de Pedidos (${ordersCount} total)</h3>
                ${sedesDeNodo.length > 0 ? `
                <div class="orders-list">
                    ${sedesDeNodo.map(s => `
                        <div class="order-row">
                            <span class="order-sede">${s.name}</span>
                            <span class="order-count">💊 ${Object.values(s.inventario).reduce((a,b)=>a+b,0)} u.</span>
                        </div>
                    `).join('')}
                </div>` : '<p style="font-size:0.8rem;color:#66788a;text-align:center;padding:20px 0">Sin sedes asignadas</p>'}
            </div>
        `;

        document.getElementById('panel-nodo-select').onchange = e => {
            selectedNodoIdx = parseInt(e.target.value); render();
        };
        document.getElementById('btn-apply-nodo').onclick = () => {
            const dias = parseInt(document.getElementById('panel-nodo-dias').value);
            if(dias > 0) {
                nodosConfig[selectedNodoIdx].diasValidacion = dias;
                // Update visual on nodo card
                const nRT = nodos[selectedNodoIdx];
                if(nRT) nRT.elem.innerHTML = buildNodoCardHTML(nRT.id, nodosConfig[selectedNodoIdx].name, dias);
                showToast(`Días de validación actualizados a ${dias}`);
            }
        };
    }
    render();
}

// =====================================================================
// PANEL: CENTRO DE COSTOS
// =====================================================================
function renderCentroPanel(body) {
    body.innerHTML = `
        <div class="config-section">
            <h3>Parámetros del Centro de Costos</h3>
            <div class="config-field">
                <label>Días de procesamiento</label>
                <input class="field-input" type="number" min="1" max="60" id="panel-centro-dias" value="${centroCostosConfig.diasProcesamiento}">
            </div>
            <p style="font-size:0.75rem;color:#66788a;margin-bottom:10px;">Define cuántos días tarda la Administración Central en procesar una orden de compra antes de enviarla al proveedor.</p>
            <button class="config-apply-btn" id="btn-apply-centro">
                <i class="fas fa-save"></i> Aplicar
            </button>
        </div>
        <div class="config-section">
            <h3>Estadísticas de Órdenes</h3>
            <div class="config-field">
                <label>Total órdenes procesadas</label>
                <span style="font-weight:800;color:var(--primary)">${nodos.reduce((a,n)=>a+n.ordersReceived,0)}</span>
            </div>
            <div class="config-field">
                <label>Sedes activas</label>
                <span style="font-weight:800;color:var(--primary)">${sedes.length}</span>
            </div>
            <div class="config-field">
                <label>Nodos validadores</label>
                <span style="font-weight:800;color:var(--primary)">${nodos.length}</span>
            </div>
        </div>
    `;
    document.getElementById('btn-apply-centro').onclick = () => {
        const dias = parseInt(document.getElementById('panel-centro-dias').value);
        if(dias > 0) {
            centroCostosConfig.diasProcesamiento = dias;
            document.getElementById('centro-dias').textContent = dias;
            showToast(`Días de procesamiento actualizados a ${dias}`);
        }
    };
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
            <p style="font-size:0.75rem;color:#66788a;margin-bottom:10px;">Define el tiempo que los proveedores estratégicos tardan en despachar los insumos hacia el Centro de Costos.</p>
            <button class="config-apply-btn" id="btn-apply-prov">
                <i class="fas fa-save"></i> Aplicar
            </button>
        </div>
        <div class="config-section">
            <h3>Información del Proveedor</h3>
            <div class="config-field">
                <label>Tipo de proveedor</label>
                <span style="font-weight:800;color:var(--secondary)">Estratégico Regional</span>
            </div>
            <div class="config-field">
                <label>Cobertura</label>
                <span style="font-weight:800;color:var(--primary)">Córdoba + Sucre</span>
            </div>
            <div class="config-field">
                <label>SKUs disponibles</label>
                <span style="font-weight:800;color:var(--primary)">${productosGlobales.length}</span>
            </div>
        </div>
    `;
    document.getElementById('btn-apply-prov').onclick = () => {
        const dias = parseInt(document.getElementById('panel-prov-dias').value);
        if(dias > 0) {
            proveedorConfig.diasEntrega = dias;
            document.getElementById('proveedor-dias').textContent = dias;
            showToast(`Días de entrega actualizados a ${dias}`);
        }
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
        toast.style.cssText = `
            position:fixed; bottom:30px; left:50%; transform:translateX(-50%);
            background:var(--success); color:#fff; padding:10px 24px;
            border-radius:30px; font-weight:700; font-size:0.85rem;
            box-shadow:0 4px 15px rgba(0,0,0,0.15); z-index:9999;
            opacity:0; transition:opacity 0.3s;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = '✓ ' + msg;
    toast.style.opacity = '1';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

// =====================================================================
// SETUP INIT
// =====================================================================
initData();
window.addEventListener('resize', drawConnections);
setTimeout(drawConnections, 800);

// --- CONFIGURACIÓN DE LOS ACTORES ---
const numSedes = 19;
const numNodos = 4;

// Generamos 200 productos médicos diferentes
const productosGlobales = [
    "Tapabocas", "Guantes Nitrilo", "Jeringa 5ml", "Gasa Estéril", "Alcohol 70%", "Bisturí #11", "Sutura Seda", "Suero Fisiológico", "Algodón", "Vendas",
    "Jeringa 10ml", "Guantes Látex", "Gasa No Estéril", "Bisturí #15", "Sutura Nylon", "Dextrosa 5%", "Isodine Solución", "Micropore", "Esparadrapo", "Bajalénguas",
    "Termómetro Digital", "Fonendoscopio", "Tensiometro", "Oxímetro", "Catéter #18", "Catéter #20", "Catéter #22", "Bolsa Colectora", "Sonda Folley", "Sonda Nelaton",
    "Guantes de Manejo", "Mascarilla N95", "Careta Protección", "Bata Quirúrgica", "Gorro Enfermera", "Polainas", "Jabón Quirúrgico", "Gel Antibacterial", "Clorhexidina", "Agua Oxigenada",
    "Cánula Nasal", "Máscara Reservorio", "Tubería Oxígeno", "Humidificador", "Flujómetro", "Aguja Hipodérmica", "Yelco #18", "Yelco #20", "Yelco #22", "Yelco #24",
    "Compresa Abdominal", "Apósito Transparente", "Venda de Yeso", "Venda Elástica", "Venda de Cobán", "Algodón Laminado", "Drenaje Penrose", "Drenaje Redon", "Sonda Nasogástrica", "Sonda de Aspiración",
    "Electrodo Adulto", "Electrodo Pedátrico", "Papel EKG", "Gel Conductor", "Laringoscopio", "Tubo Endotraqueal", "Guía Intubación", "Cánula Guedel", "Mascarilla Laríngea", "Ambú Adulto",
    "Ambú Pedátrico", "Bolsa de Reanimación", "Llave de 3 Vías", "Extensión Anestesia", "Buretrol", "Equipo Microgoteo", "Equipo Macrogoteo", "Equipo Transfusión", "Filtro Sangre", "Torniquete",
    "Tubo Tapa Roja", "Tubo Tapa Lila", "Tubo Tapa Azul", "Tubo Tapa Amarilla", "Lanzeta", "Portaobjetos", "Cubreobjetos", "Recolector Orina", "Recolector Coprológico", "Contenedor Guardian",
    "Bolsa Roja Bio", "Bolsa Gris", "Bolsa Verde", "Desinfectante Quirófano", "Limpiador Ultrasónico", "Lubricante Quirúrgico", "Especulo Vaginal", "Citobrush", "Espátula Ayre", "Fijador Citológico",
    "Curitas", "Sutura Catgut", "Sutura Prolene", "Sutura Vicryl", "Malla Quirúrgica", "Cera para Hueso", "Grapadora Piel", "Extractor Grapas", "Drenaje Hemovac", "Bolsa de Colostomía",
    "Barrera Protectora", "Pasta Nivelladora", "Polvo Stomahesive", "Toalla Desinfectante", "Sábana Desechable", "Funda Almohada", "Pañal Adulto", "Pañal Pediátrico", "Crema Antipañalitis", "Pañitos Húmedos",
    "Clonixino Lisina", "Acetaminofén Jarabe", "Dipirona Ampolla", "Diclofenaco Gel", "Gasas Vaselinadas", "Parches Hidrocoloide", "Alginato Calcio", "Hidrogel", "Pomada Desbridante", "Sulfadiazina Plata",
    "Glucometro", "Tiras Ventas", "Lancetas Digitales", "Humidificador CPAP", "Máscara CPAP", "Filtro Respirador", "Circuito Paciente", "Boca de Aspiración", "Filtro HEPA", "Sensor SpO2",
    "Cable EKG", "Manguito Tensión", "Bombilla Laringo", "Batería Desfibrilador", "Electrodos DEA", "Gel para Ultrasonido", "Papel Termosensible", "Limpiador de Lentes", "Kit Citología", "Espéculo Otorrino",
    "Baja lenguas madera", "Hisopo Dacrón", "Medio Transporte", "Punta Micropipeta", "Tubo Eppendorf", "Placa Petri", "Agar Sangre", "Agar MacConkey", "Tincion Gram", "Aceite Inmersión",
    "Caja de Bioseguridad", "Guardián Agujas", "Bolsa Residuos Especiales", "Jabón Enzimático", "Detergente Grado Medico", "Alcohol Glicerinado", "Toalla de Papel", "Dispensador Jabón", "Tapa oídos", "Gafas Protectoras",
    "Escudo Facial", "Chaleco Plomado", "Cuello Plomado", "Marcador Quirúrgico", "Regla Médica", "Martillo Reflejos", "Diapasón", "Linterna Examen", "Espejo Laríngeo", "Otoscopio",
    "Oftalmoscopio", "Cinta Métrica", "Báscula Pesabebés", "Tallímetro", "Negatoscopio", "Portabueros", "Escalerilla 2 Pasos", "Mesa Mayo", "Lámpara Cielítica", "Aspirador Secreciones",
    "Nebulizador", "Concentrador Oxígeno", "Cilindro Oxígeno", "Regulador Oxígeno", "Silla Ruedas", "Muletas Aluminio", "Caminador Fijo", "Bastón de Apoyo", "Cabestrillo Tela", "Inmovilizador Cuello",
    "Tabla Espinal", "Inmovilizador Lateral", "Arnés de Sujeción", "Botiquín Emergencia", "Camilla Lona", "Manta Térmica", "Kit Quemaduras", "Resucitador Manual", "Válvula PEEP", "Cánula Yankauer"
];

// Ajustamos la cantidad de productos para asegurar que sean exactamente 200 si la lista es diferente
while(productosGlobales.length < 200) {
    productosGlobales.push(`Insumo Médico Especializado ${productosGlobales.length + 1}`);
}
if(productosGlobales.length > 200) {
    productosGlobales.length = 200;
}

const limitReordenLocal = 30; // Alerta local (30% de 100)
const qtyMax = 100; // CADA UNO CON 100 UNIDADES

// Variables de Tiempo
let currentTick = 0; 
const maxTicks = 600; 
let baseTickMs = 500; 
let speedMultiplier = 1;
let simuladorActivo = null;

const sedesContainer = document.getElementById('container-sedes');
const nodosContainer = document.getElementById('container-nodos');
const centro = document.getElementById('centro-0');
const proveedor = document.getElementById('proveedor-0');
const pathsLayer = document.getElementById('paths-layer');
const particlesLayer = document.getElementById('particles-layer');

const valMonth = document.getElementById('val-month');
const valDay = document.getElementById('val-day');
const valWeek = document.getElementById('val-week');
const valHour = document.getElementById('val-hour');
const speedVal = document.getElementById('speed-val');
const speedSlider = document.getElementById('speed-slider');

// --- ESTRUCTURAS DE DATOS ---
let sedes = [];
let nodos = [];

function initData() {
    sedesContainer.innerHTML = '';
    nodosContainer.innerHTML = '';
    sedes = [];
    nodos = [];
    currentTick = 0;

    for(let i=0; i<numSedes; i++) {
        const loc = i < 11 ? 'CÓR' : 'SUC'; 
        const id = `sede-${i}`;
        const nodoAsignado = `nodo-${i % numNodos}`; 
        
        let inv = {};
        productosGlobales.forEach(p => inv[p] = qtyMax);

        const div = document.createElement('div');
        div.className = 'node-card sede';
        div.id = id;
        
        div.innerHTML = `
            <div class="title-row">
                <span class="title">Sede ${i+1} (${loc})</span>
                <span class="pacientes-badge" title="Pacientes Atendidos" id="${id}-pacientes"><i class="fas fa-user-injured"></i> 0</span>
            </div>
            <div class="inventory-header">
                <span>Inventario (200 Prod.)</span>
                <span class="stock-status-summary" id="${id}-summary">Ok</span>
            </div>
            <ul class="inventory-list scrollable" id="${id}-invlist">
                ${productosGlobales.map(p => `
                    <li class="inv-item high" id="${id}-item-${p}">
                        <span>${p}</span> <span class="qty">${inv[p]}</span>
                    </li>
                `).join('')}
            </ul>
        `;
        sedesContainer.appendChild(div);
        
        sedes.push({ 
            id, target: nodoAsignado, inventario: Object.assign({}, inv),
            pedidoEnCamino: {}, pacientes: 0, elem: div, name: `Sede ${i+1}`
        });
    }

    for(let i=0; i<numNodos; i++) {
        const id = `nodo-${i}`;
        const div = document.createElement('div');
        div.className = 'node-card nodo';
        div.id = id;
        div.innerHTML = `<span class="title">Nodo Validador ${i+1}</span>
                         <span class="stock-title" style="margin-top:10px;display:block;font-size:0.75rem;color:var(--primary);font-weight:700">Validación de Pedidos: <span class="val" style="color:var(--text-header);font-weight:900" id="${id}-pedidos">0</span></span>`;
        nodosContainer.appendChild(div);
        nodos.push({ id, elem: div, ordersReceived: 0 });
    }
}

// 3. Dibujar Conexiones (SVG)
function drawSVGLine(elem1, elem2, color, className) {
    const rect1 = elem1.getBoundingClientRect();
    const rect2 = elem2.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const mainRect = document.querySelector('.simulator-container').getBoundingClientRect();
    
    if(!rect1 || !rect2) return;

    const x1 = rect1.left - mainRect.left + rect1.width/2;
    const y1 = rect1.top - mainRect.top + scrollTop + rect1.height/2;
    const x2 = rect2.left - mainRect.left + rect2.width/2;
    const y2 = rect2.top - mainRect.top + scrollTop + rect2.height/2;
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', color);
    line.setAttribute('class', `path-line ${className}`);
    pathsLayer.appendChild(line);
}

function drawConnections() {
    pathsLayer.style.height = document.documentElement.scrollHeight + 'px';
    pathsLayer.innerHTML = pathsLayer.innerHTML.substring(0, pathsLayer.innerHTML.indexOf('</defs>') + 7); 
    
    sedes.forEach(sede => {
        const targetNode = document.getElementById(sede.target);
        drawSVGLine(sede.elem, targetNode, '#9fb9cc', 'path-sede-nodo');
    });
    nodos.forEach(nodo => {
        drawSVGLine(nodo.elem, centro, '#9fb9cc', 'path-nodo-centro');
    });
    drawSVGLine(centro, proveedor, '#9fb9cc', 'path-centro-prov');
}

// --- ACTUALIZACION UI ---
function updateSedeUI(sede) {
    document.getElementById(`${sede.id}-pacientes`).innerHTML = `<i class="fas fa-user-injured"></i> ${sede.pacientes}`;
    let deficitExtreme = false;
    let anyLow = false;
    let itemsInAlert = 0;

    productosGlobales.forEach(p => {
        const itemLI = document.getElementById(`${sede.id}-item-${p}`);
        const count = sede.inventario[p];
        itemLI.querySelector('.qty').innerText = count;
        
        itemLI.className = 'inv-item';
        if (count <= 0) {
            itemLI.classList.add('low');
            deficitExtreme = true;
            itemsInAlert++;
        } else if (count < limitReordenLocal) {
            itemLI.classList.add('low');
            anyLow = true;
            itemsInAlert++;
        } else if (count >= 80) {
            itemLI.classList.add('high');
        } else {
            itemLI.classList.add('med');
        }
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
        summaryElem.innerText = "Operacional";
        summaryElem.className = 'stock-status-summary text-success';
    }
}

function sendParticle(fromId, toId, type, label='', callback=null) {
    const fromElem = document.getElementById(fromId);
    const toElem = document.getElementById(toId);
    if(!fromElem || !toElem) return;

    const stepDurationMs = (baseTickMs * 1.5) / speedMultiplier; 

    const fromRect = fromElem.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const mainRect = document.querySelector('.simulator-container').getBoundingClientRect();

    const particle = document.createElement('div');
    particle.className = `particle ${type}`;
    particle.innerHTML = label;
    
    const startX = fromRect.left - mainRect.left + fromRect.width/2;
    const startY = fromRect.top - mainRect.top + scrollTop + fromRect.height/2;
    particle.style.left = `${startX}px`;
    particle.style.top = `${startY}px`;
    
    particle.style.transitionDuration = `${stepDurationMs}ms`;
    
    particlesLayer.appendChild(particle);

    setTimeout(() => {
        particle.classList.add('visible');
        const currentToRect = toElem.getBoundingClientRect();
        const endX = currentToRect.left - mainRect.left + currentToRect.width/2;
        const endY = currentToRect.top - mainRect.top + scrollTop + currentToRect.height/2;

        particle.style.left = `${endX}px`;
        particle.style.top = `${endY}px`;
    }, 50); 

    setTimeout(() => {
        particle.classList.remove('visible');
        setTimeout(() => {
            particle.remove();
            if(callback) callback();
        }, 100);
    }, stepDurationMs);
}


// --- CONSUMO DE PACIENTES ---
function processAtenderPaciente(sede) {
    sede.pacientes++;
    // Con 200 productos, cada paciente consume entre 5 y 15 productos al azar
    const numProdToUse = Math.floor(Math.random() * 11) + 5;
    const prodsShuffled = [...productosGlobales].sort(() => 0.5 - Math.random());
    const usedProds = prodsShuffled.slice(0, numProdToUse);

    usedProds.forEach(p => {
        if(sede.inventario[p] > 0) {
            const consumo = Math.floor(Math.random() * 4) + 1; 
            sede.inventario[p] -= consumo;
            if (sede.inventario[p] < 0) sede.inventario[p] = 0;
        }
    });

    updateSedeUI(sede);
}

// --- LOGICA DE TIEMPO (TICK) ---
function gameTick() {
    currentTick++;
    if(currentTick > maxTicks) {
        pauseSimulation();
        return;
    }

    let hour = ((currentTick - 1) % 10) + 1;
    let absoluteDay = Math.floor((currentTick - 1) / 10) + 1; 
    let month = Math.floor((absoluteDay - 1) / 20) + 1;
    let dayOfMonth = ((absoluteDay - 1) % 20) + 1;
    let weekOfMonth = Math.floor((dayOfMonth - 1) / 5) + 1;
    let dayOfWeek = ((dayOfMonth - 1) % 5) + 1;

    valMonth.innerText = month;
    valWeek.innerText = weekOfMonth;
    valDay.innerText = dayOfWeek;
    valHour.innerText = hour;

    // Con más productos, llegan un poco más de pacientes para generar flujo
    const atencionesQty = Math.floor(Math.random() * 8) + 3;
    for(let i=0; i<atencionesQty; i++){
        const s = sedes[Math.floor(Math.random() * sedes.length)];
        processAtenderPaciente(s);
    }

    if (dayOfMonth === 18 && hour === 1) {
        startRestockProcess();
    }
}

function startRestockProcess() {
    sedes.forEach(s => {
        productosGlobales.forEach(p => {
            s.pedidoEnCamino[p] = qtyMax - s.inventario[p];
            if (s.pedidoEnCamino[p] < 0) s.pedidoEnCamino[p] = 0;
        });

        sendParticle(s.id, s.target, 'info', '<i class="fas fa-file-medical"></i>', () => {
            const n = nodos.find(nodo => nodo.id === s.target);
            n.ordersReceived++;
            document.getElementById(`${n.id}-pedidos`).innerText = n.ordersReceived;
        });
    });

    setTimeout(() => {
        nodos.forEach(n => {
            sendParticle(n.id, centro.id, 'info', '<i class="fas fa-envelope-open-text"></i>');
        });
    }, (baseTickMs / speedMultiplier) * 3);

    setTimeout(() => {
        sendParticle(centro.id, proveedor.id, 'info', '<i class="fas fa-credit-card"></i>');
    }, (baseTickMs / speedMultiplier) * 6);

    setTimeout(() => {
        sendParticle(proveedor.id, centro.id, 'merch', '<i class="fas fa-box"></i>', () => {
            nodos.forEach(n => {
                sendParticle(centro.id, n.id, 'merch', '<i class="fas fa-boxes"></i>', () => {
                    const sedesDeNodo = sedes.filter(s => s.target === n.id);
                    sedesDeNodo.forEach(s => {
                        sendParticle(n.id, s.id, 'merch', '<i class="fas fa-truck-loading"></i>', () => {
                            productosGlobales.forEach(p => {
                                s.inventario[p] += s.pedidoEnCamino[p];
                                s.pedidoEnCamino[p] = 0; 
                            });
                            updateSedeUI(s);
                        });
                    });
                });
            });
        });
    }, (baseTickMs / speedMultiplier) * 15);
}

function showReport() {
    const tbody = document.querySelector('#report-table tbody');
    tbody.innerHTML = '';
    
    document.querySelector('.modal-title').innerText = "Cierre Trimestral - Medisinu (200 SKUs)";
    document.querySelector('.modal-content p').innerText = "Resumen de eficiencia para el catálogo extendido de 200 productos.";

    sedes.forEach(s => {
        let criticosDesc = [];
        let totalQty = 0;
        
        productosGlobales.forEach(p => {
            if(s.inventario[p] <= 0) criticosDesc.push(p);
            totalQty += s.inventario[p];
        });

        const critHTML = criticosDesc.length > 0 ? `<span class="text-danger">${criticosDesc.length} SKUs en Cero</span>` : 'Sin quiebres';
        const avgStock = (totalQty / productosGlobales.length).toFixed(1);
        const efficiency = ((totalQty / (productosGlobales.length * qtyMax)) * 100).toFixed(1);

        tbody.innerHTML += `
            <tr>
                <td><strong>${s.name}</strong></td>
                <td>${s.pacientes}</td>
                <td>${critHTML}</td>
                <td><span class="text-success">${efficiency}%</span> (Prom: ${avgStock}u)</td>
            </tr>
        `;
    });

    document.getElementById('reportModal').style.display = 'block';
}

function calculateInterval() {
    return baseTickMs / speedMultiplier;
}

function pauseSimulation() {
    if(simuladorActivo) {
        clearInterval(simuladorActivo);
        simuladorActivo = null;
    }
    const btn = document.getElementById('btn-simulate');
    btn.innerHTML = '<i class="fas fa-check-circle"></i> Ciclo Completado';
    btn.disabled = true;

    if(currentTick >= maxTicks) {
        setTimeout(showReport, 1000);
    }
}

function startSimulation() {
    if(!simuladorActivo && currentTick < maxTicks) {
        simuladorActivo = setInterval(gameTick, calculateInterval());
        document.getElementById('btn-simulate').innerHTML = '<i class="fas fa-pause"></i> Pausar Simulación';
    }
}

document.getElementById('btn-simulate').addEventListener('click', () => {
    if(simuladorActivo) pauseSimulation();
    else startSimulation();
});

document.getElementById('btn-burst').addEventListener('click', () => {
    sedes.forEach(s => {
        for(let i=0; i<15; i++) {
            processAtenderPaciente(s);
        }
    });
});

speedSlider.addEventListener('input', (e) => {
    speedMultiplier = parseFloat(e.target.value);
    speedVal.innerText = speedMultiplier + 'x';
    if(simuladorActivo) {
        clearInterval(simuladorActivo);
        simuladorActivo = setInterval(gameTick, calculateInterval());
    }
});

document.getElementById('btn-restart').addEventListener('click', () => {
    document.getElementById('reportModal').style.display = 'none';
    document.getElementById('btn-simulate').disabled = false;
    document.getElementById('btn-simulate').innerHTML = '<i class="fas fa-play"></i> Iniciar Simulador';
    initData();
    valMonth.innerText = '1';
    valWeek.innerText = '1';
    valDay.innerText = '1';
    valHour.innerText = '1';
});

document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('reportModal').style.display = 'none';
});

// EVENTOS KPI
document.getElementById('btn-kpi').addEventListener('click', showKPIReport);

document.addEventListener('keydown', (e) => {
    if(e.key.toLowerCase() === 'g') {
        showKPIReport();
    }
});

document.getElementById('close-kpi').addEventListener('click', () => {
    document.getElementById('kpiModal').style.display = 'none';
});

let chartGlobalNivelServicio = null;
let chartGlobalQuiebres = null;
let chartSedeInventario = null;
let chartSedeDistribucion = null;

function showKPIReport() {
    const kpiSelect = document.getElementById('kpi-sede-select');
    kpiSelect.innerHTML = '<option value="global">Vista Global (Todas las sedes)</option>';
    sedes.forEach(s => {
        kpiSelect.innerHTML += `<option value="${s.id}">${s.name}</option>`;
    });

    kpiSelect.onchange = (e) => {
        renderKPIs(e.target.value);
    };

    renderKPIs('global');
    document.getElementById('kpiModal').style.display = 'block';
}

function renderKPIs(view) {
    const globalDash = document.getElementById('kpi-global-dashboard');
    const sedeDash = document.getElementById('kpi-sede-dashboard');
    
    if(chartGlobalNivelServicio) chartGlobalNivelServicio.destroy();
    if(chartGlobalQuiebres) chartGlobalQuiebres.destroy();
    if(chartSedeInventario) chartSedeInventario.destroy();
    if(chartSedeDistribucion) chartSedeDistribucion.destroy();

    Chart.defaults.color = '#33475b';
    Chart.defaults.font.family = 'Inter';

    if (view === 'global') {
        globalDash.style.display = 'block';
        sedeDash.style.display = 'none';

        let totalPacientes = 0;
        let totalQuiebres = 0;
        let sumaServiceLevel = 0;

        let sedesNames = [];
        let sedesServiceLevels = [];
        let sedesQuiebres = [];

        sedes.forEach(s => {
            totalPacientes += s.pacientes;
            let stockOuts = 0;

            productosGlobales.forEach(p => {
                if(s.inventario[p] <= 0) { stockOuts++; totalQuiebres++; }
            });

            const serviceLevel = (100 - ((stockOuts / productosGlobales.length) * 100)).toFixed(1);
            sumaServiceLevel += parseFloat(serviceLevel);

            sedesNames.push(s.name);
            sedesServiceLevels.push(serviceLevel);
            sedesQuiebres.push(stockOuts);
        });

        document.getElementById('kpi-gl-pacientes').innerText = totalPacientes;
        document.getElementById('kpi-gl-servicio').innerText = (sumaServiceLevel / sedes.length).toFixed(1) + '%';
        document.getElementById('kpi-gl-quiebres').innerText = totalQuiebres;
        document.getElementById('kpi-gl-sobrestock').innerText = "Análisis 200 SKUs";

        const ctxGLService = document.getElementById('chartGlobalNivelServicio').getContext('2d');
        chartGlobalNivelServicio = new Chart(ctxGLService, {
            type: 'bar',
            data: { labels: sedesNames, datasets: [{ label: 'Nivel de Servicio (%)', data: sedesServiceLevels, backgroundColor: 'rgba(0, 86, 179, 0.4)', borderColor: '#0056b3', borderWidth: 1 }] },
            options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { title: { display: true, text: 'Nivel de Servicio por Sede' } } }
        });

        const ctxGLQuiebres = document.getElementById('chartGlobalQuiebres').getContext('2d');
        chartGlobalQuiebres = new Chart(ctxGLQuiebres, {
            type: 'line',
            data: { labels: sedesNames, datasets: [{ label: 'Productos en Quiebre', data: sedesQuiebres, backgroundColor: 'rgba(220, 53, 69, 0.2)', borderColor: '#dc3545', fill: true }] },
            options: { responsive: true, scales: { y: { beginAtZero: true } }, plugins: { title: { display: true, text: 'Quiebres Totales por Sede' } } }
        });

    } else {
        globalDash.style.display = 'none';
        sedeDash.style.display = 'block';

        const s = sedes.find(sede => sede.id === view);
        
        let stockOuts = 0;
        let sumStock = 0;
        let stockStatusCount = { critico: 0, normal: 0, sobrestock: 0 };
        let top5Critical = [];

        productosGlobales.forEach(p => {
            let val = s.inventario[p];
            sumStock += val;
            if(val <= 0) { stockOuts++; stockStatusCount.critico++; }
            else if(val >= 80) { stockStatusCount.sobrestock++; }
            else { stockStatusCount.normal++; }
            
            top5Critical.push({name: p, val: val});
        });

        top5Critical.sort((a,b) => a.val - b.val);
        const top5 = top5Critical.slice(0, 10);

        const serviceLevel = (100 - ((stockOuts / productosGlobales.length) * 100)).toFixed(1);
        const stockPromedio = (sumStock / productosGlobales.length).toFixed(1);
        const rotacion = sumStock > 0 ? (s.pacientes / sumStock).toFixed(2) : '0.00';

        document.getElementById('kpi-sd-pacientes').innerText = s.pacientes;
        document.getElementById('kpi-sd-servicio').innerText = serviceLevel + '%';
        document.getElementById('kpi-sd-stock').innerText = stockPromedio;
        document.getElementById('kpi-sd-rotacion').innerText = rotacion;

        const ctxSDInv = document.getElementById('chartSedeInventario').getContext('2d');
        chartSedeInventario = new Chart(ctxSDInv, {
            type: 'bar',
            data: { labels: top5.map(x => x.name), datasets: [{ label: 'Stock Crítico (Top 10)', data: top5.map(x => x.val), backgroundColor: 'rgba(220, 53, 69, 0.7)' }] },
            options: { responsive: true, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { title: { display: true, text: 'Top 10 Productos con Menor Stock' } } }
        });

        const ctxSDDist = document.getElementById('chartSedeDistribucion').getContext('2d');
        chartSedeDistribucion = new Chart(ctxSDDist, {
            type: 'doughnut',
            data: { labels: ['Crítico/Quiebre', 'Normal', 'Sobrestock'], datasets: [{ data: [stockStatusCount.critico, stockStatusCount.normal, stockStatusCount.sobrestock], backgroundColor: ['#dc3545', '#0056b3', '#28a745'] }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { display: true, title: { display: true, text: 'Distribución Global de los 200 SKUs' } } }
        });
    }
}

// SETUP INIT
initData();
window.addEventListener('resize', drawConnections);
setTimeout(drawConnections, 800);

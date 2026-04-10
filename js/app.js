// APP Logic

// Utils for charts memory management
window.ChartInstances = {};

function toggleCollapsible(id) {
  const container = document.getElementById(id);
  if (!container) return;
  const isExpanded = container.classList.contains('space-y-4');
  
  // Toggle space
  container.classList.remove(isExpanded ? 'space-y-4' : 'space-y-0');
  container.classList.add(isExpanded ? 'space-y-0' : 'space-y-4');
  
  const header = container.querySelector('.collapsible-header');
  const iconWrap = container.querySelector('.collapsible-icon-wrapper');
  const hint = container.querySelector('.collapsible-hint');
  const content = container.querySelector('.collapsible-content');
  
  if (isExpanded) { // Colapsando
    header.classList.remove('shadow-sm', 'border-b-transparent', 'rounded-b-none');
    header.classList.add('hover:bg-slate-50');
    iconWrap.classList.remove('rotate-0');
    iconWrap.classList.add('-rotate-90');
    hint.classList.remove('hidden');
    content.classList.remove('max-h-[5000px]', 'opacity-100');
    content.classList.add('max-h-0', 'opacity-0');
  } else { // Expandiendo
    header.classList.add('shadow-sm', 'border-b-transparent', 'rounded-b-none');
    header.classList.remove('hover:bg-slate-50');
    iconWrap.classList.add('rotate-0');
    iconWrap.classList.remove('-rotate-90');
    hint.classList.add('hidden');
    content.classList.add('max-h-[5000px]', 'opacity-100');
    content.classList.remove('max-h-0', 'opacity-0');
  }
}

window.toggleCollapsible = toggleCollapsible;

// Cambio de vistas de tabla/graficos
window.changeViewMode = function(id, value) {
  const container = document.getElementById(`${id}-container`);
  const viewSelectorContainer = document.getElementById(`${id}-selector`);
  
  if (!container || !viewSelectorContainer) return;
  
  // Update UI Selector
  viewSelectorContainer.innerHTML = Components.renderViewSelector(id, [
    { label: 'Tabla', value: 'table' },
    { label: 'Gráficas', value: 'chart' }
  ], value, 'changeViewMode');

  // Guardamos info del config store
  const config = window.AppStore.sections[id];
  if (!config) return;

  if (value === 'table') {
    container.innerHTML = Components.renderTable(config.rows, config.totals, config.title, `${id}-selector-inner`);
    document.getElementById(`${id}-selector-inner`).appendChild(viewSelectorContainer);
  } else {
    container.innerHTML = Components.renderChartView(id, config.title);
    document.getElementById(`${id}-right-content`).appendChild(viewSelectorContainer);
    renderChartFilters(id, 'ambos', config.comparisonData);
  }
};

window.changeCardViewMode = function(idPrefix, value) {
  const cardsHeader = document.getElementById(`${idPrefix}-cards-header`);
  const cardsContent = document.getElementById(`${idPrefix}-cards-content`);
  const chartsContent = document.getElementById(`${idPrefix}-charts-content`);
  const selectorContainer = document.getElementById(`${idPrefix}-selector-container`);
  const config = window.AppStore.globals[idPrefix];

  if (!cardsHeader || !cardsContent || !chartsContent) return;

  if (value === 'cards') {
    cardsHeader.classList.remove('hidden');
    cardsContent.classList.remove('hidden');
    chartsContent.classList.add('hidden');
    selectorContainer.innerHTML = Components.renderViewSelector(idPrefix, [
      { label: 'Tarjetas', value: 'cards' },
      { label: 'Gráficas', value: 'charts' }
    ], 'cards', 'changeCardViewMode');
  } else {
    cardsHeader.classList.add('hidden');
    cardsContent.classList.add('hidden');
    chartsContent.classList.remove('hidden');
    
    // El chart container ya fue inicializado adentro
    chartsContent.innerHTML = Components.renderChartView(idPrefix + '-cgc', 'Resumen Gráfico', true);
    
    // Inject the view selector
    const rightSide = document.getElementById(`${idPrefix}-cgc-right-content`);
    const newSelectorWrap = document.createElement('div');
    newSelectorWrap.innerHTML = Components.renderViewSelector(idPrefix, [
      { label: 'Tarjetas', value: 'cards' },
      { label: 'Gráficas', value: 'charts' }
    ], 'charts', 'changeCardViewMode');
    rightSide.appendChild(newSelectorWrap);
    
    renderChartFilters(idPrefix + '-cgc', 'ambos', config.comparisonData);
  }
};

function renderChartFilters(idPrefix, activeFilter, comparisonData) {
  const container = document.getElementById(`${idPrefix}-filter-mode`);
  if (!container) return;
  
  const modes = [
    { id: 'ambos', label: 'Ver Ambos' }, { id: 'con', label: 'Con' }, { id: 'sin', label: 'Sin' }
  ];
  
  container.innerHTML = modes.map(mode => `
    <button onclick="window.updateChartFilter('${idPrefix}', '${mode.id}')"
      class="px-4 py-1.5 text-nav-pill rounded-md transition-all ${activeFilter === mode.id ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' : 'text-slate-400 hover:text-slate-600'}">
      ${mode.label}
    </button>
  `).join('');

  // Re-render plots
  buildCharts(idPrefix, activeFilter, comparisonData);
  
  // Guardar estado en memoria por si hace update 
  window.ChartState = window.ChartState || {};
  window.ChartState[idPrefix] = comparisonData;
}

window.updateChartFilter = function(idPrefix, filter) {
  renderChartFilters(idPrefix, filter, window.ChartState[idPrefix]);
}

const COLORS = {
  meta: '#334155', // slate-700
  conAdic: '#3b82f6', // blue-500
  sinAdic: '#10b981', // emerald-500
  pendiente: '#f59e0b', // amber-500
  descartado: '#ef4444', // red-500
  servicios: '#8b5cf6', // purple-500
};

function initChart(canvasId, type, config) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  if(window.ChartInstances[canvasId]) {
    window.ChartInstances[canvasId].destroy();
  }
  window.ChartInstances[canvasId] = new Chart(ctx, { type, ...config });
}

function buildCharts(idPrefix, filterMode, comparisonData) {
  if (!window.Chart) return;

  const labels = comparisonData.map(d => d.name);

  // A. VENTAS
  let dVentas = [ { label: 'Meta', data: comparisonData.map(d => d.meta), backgroundColor: COLORS.meta } ];
  if (filterMode === 'ambos' || filterMode === 'con') dVentas.push({ label: 'Ventas Con', data: comparisonData.map(d => d.ventasAdicionales), backgroundColor: COLORS.conAdic });
  if (filterMode === 'ambos' || filterMode === 'sin') dVentas.push({ label: 'Ventas Sin', data: comparisonData.map(d => d.ventasSinAdicionales), backgroundColor: COLORS.sinAdic });

  initChart(`${idPrefix}-chart-ventas`, 'bar', {
    data: { labels, datasets: dVentas },
    options: { responsive: true, maintainAspectRatio: false }
  });

  // B. INSTALACIÓN
  let dInst = [];
  if (filterMode === 'ambos' || filterMode === 'con') {
    dInst.push({ label: 'Instalado Con', data: comparisonData.map(d => d.instaladoAdiciones), backgroundColor: COLORS.conAdic, stack: 'Stack 0' });
    dInst.push({ label: 'Pendiente Con', data: comparisonData.map(d => d.pendienteAdiciones), backgroundColor: '#eab308', stack: 'Stack 0' });
  }
  if (filterMode === 'ambos' || filterMode === 'sin') {
    dInst.push({ label: 'Instalado Sin', data: comparisonData.map(d => d.instalado), backgroundColor: COLORS.sinAdic, stack: 'Stack 1' });
    dInst.push({ label: 'Pendiente Sin', data: comparisonData.map(d => d.pendiente), backgroundColor: COLORS.pendiente, stack: 'Stack 1' });
  }

  initChart(`${idPrefix}-chart-inst`, 'bar', {
    data: { labels, datasets: dInst },
    options: { responsive: true, maintainAspectRatio: false, scales: { x: { stacked: true }, y: { stacked: true } } }
  });

  // C. SERVICIOS
  initChart(`${idPrefix}-chart-serv`, 'bar', {
    data: { labels, datasets: [{ label: 'Servicios', data: comparisonData.map(d => d.servicios), backgroundColor: COLORS.servicios }] },
    options: { responsive: true, maintainAspectRatio: false }
  });
}

// Main Flow
window.AppStore = { sections: {}, globals: {} };

async function initApp() {
  const root = document.getElementById('main-content');
  root.innerHTML = Components.renderDashboardSkeleton();

  // Simulating fetch delay
  await new Promise(r => setTimeout(r, 1000));
  
  const data = window.DASHBOARD_DATA;
  if (!data) {
     root.innerHTML = Components.renderError('Datos vacíos o no encontrados');
     return;
  }

  const allRows = data.flatMap(s => s.ubicaciones.flatMap(u => u.filas));
  const globalTotals = Calculations.calculateTotals(allRows);
  
  const sectionG1 = data.find(s => s.id === 'g1');
  const sectionG2 = data.find(s => s.id === 'g2');
  let bogotaCombinedTotals = null;
  let bogotaComparisonData = [];

  if (sectionG1 && sectionG2) {
    const rowsG1 = sectionG1.ubicaciones.flatMap(u => u.filas);
    const rowsG2 = sectionG2.ubicaciones.flatMap(u => u.filas);
    const totG1 = Calculations.calculateTotals(rowsG1);
    const totG2 = Calculations.calculateTotals(rowsG2);
    bogotaCombinedTotals = Calculations.calculateTotals([...rowsG1, ...rowsG2]);
    bogotaComparisonData = [ { ...totG1, name: 'Grupo 1' }, { ...totG2, name: 'Grupo 2' } ];
  }

  window.AppStore.globals['globalTotals'] = { comparisonData: [globalTotals] };
  window.AppStore.globals['bogotaTotals'] = { comparisonData: bogotaComparisonData };

  let html = '';

  // 1. Gerenal Colombia
  html += '<section class="mb-6 lg:mb-5">';
  html += Components.renderCollapsibleSection('g-col', 'General Colombia', 'Monitoreo de Objetivos y Cumplimiento', Components.renderCardGroup(globalTotals, 'General Colombia', 'globalTotals'));
  html += '</section>';

  // 2. Bogotá
  html += '<section class="mb-6 lg:mb-5 space-y-4">';
  data.filter(s => s.id === 'g1' || s.id === 'g2').forEach(sec => {
    html += renderTableSection(sec);
  });
  
  if (bogotaCombinedTotals) {
    let internalHtml = `
      <div class="space-y-6">
        ${Components.renderChartView('bog-compare', 'Comparativa Grupo 1 vs Grupo 2')}
        ${Components.renderCardGroup(bogotaCombinedTotals, 'Totales Bogotá', 'bogotaTotals')}
      </div>
    `;
    html += Components.renderCollapsibleSection('bog-tot', 'Consolidado Bogotá (G1 + G2)', 'Comparativa Operativa y Totales', internalHtml, true, 'bg-blue-600');
  }
  html += '</section>';

  // 3. Regionales / Otros
  html += '<section class="space-y-6 lg:space-y-5">';
  data.filter(s => s.id !== 'g1' && s.id !== 'g2').forEach(sec => {
    html += renderTableSection(sec);
  });
  html += '</section>';

  root.innerHTML = html;

  // Initialize view selectors and plugins
  setTimeout(() => {
     data.forEach(sec => {
       sec.ubicaciones.forEach((u, i) => {
         const sid = 'sec-' + sec.id + '-' + i;
         window.changeViewMode(sid, 'table');
       });
     });
     
     // Initialize global selectors
     let vsglobal = document.getElementById('globalTotals-selector-container');
     if(vsglobal) vsglobal.innerHTML = Components.renderViewSelector('globalTotals', [ { label: 'Tarjetas', value: 'cards' }, { label: 'Gráficas', value: 'charts' } ], 'cards', 'changeCardViewMode');

     let vsbog = document.getElementById('bogotaTotals-selector-container');
     if(vsbog) vsbog.innerHTML = Components.renderViewSelector('bogotaTotals', [ { label: 'Tarjetas', value: 'cards' }, { label: 'Gráficas', value: 'charts' } ], 'cards', 'changeCardViewMode');

     // Render the manual bogota comparison chart
     if (bogotaCombinedTotals) {
       const bogotaChartParent = document.getElementById(`bog-compare-filter-mode`);
       if(bogotaChartParent) {
         renderChartFilters('bog-compare', 'ambos', bogotaComparisonData);
       }
     }
  }, 100);
}

function renderTableSection(section) {
  const { nombre, ubicaciones } = section;
  const allRowsInSection = ubicaciones.flatMap(u => u.filas);
  const sectionTotals = Calculations.calculateTotals(allRowsInSection);
  const sectionComparisonData = ubicaciones.map(u => ({ ...Calculations.calculateTotals(u.filas), name: u.nombre }));

  let rowsHtml = '<div class="space-y-4">';
  
  ubicaciones.forEach((u, i) => {
    const locTotals = Calculations.calculateTotals(u.filas);
    const agenciasRows = u.filas.filter(r => r.tipo === 'Agencias');
    const directosRows = u.filas.filter(r => r.tipo === 'Directos');
    const compData = [
      { ...Calculations.calculateTotals(agenciasRows), name: 'Agencias' },
      { ...Calculations.calculateTotals(directosRows), name: 'Directos' }
    ];

    const uid = 'sec-' + section.id + '-' + i;
    
    // Registrar para la memoria
    window.AppStore.sections[uid] = { rows: u.filas, totals: locTotals, title: u.nombre, comparisonData: compData };

    rowsHtml += `
      <div id="${uid}-container"></div>
      <div id="${uid}-selector" class="hidden"></div>
    `;
  });

  if (ubicaciones.length > 1) {
    const chId = 'comp-' + section.id;
    rowsHtml += `<div class="mt-8 pt-6 border-t border-slate-200/50">${Components.renderChartView(chId, 'Comparativa de Ubicaciones en ' + nombre)}</div>`;
    // Register rendering chart
    setTimeout(() => { renderChartFilters(chId, 'ambos', sectionComparisonData); }, 200);
  }

  // Summary (CardGroup but static for sections like in React code "showSummary={true}")
  rowsHtml += `
    <div class="pt-2 border-t border-slate-200/50">
       ${Components.renderCardGroup(sectionTotals, nombre + ' Total', 'cg-' + section.id)}
    </div>
  `;
  setTimeout(() => {
     let cgvs = document.getElementById(`cg-${section.id}-selector-container`);
     window.AppStore.globals[`cg-${section.id}`] = { comparisonData: sectionComparisonData };
     if(cgvs) cgvs.innerHTML = Components.renderViewSelector(`cg-${section.id}`, [ { label: 'Tarjetas', value: 'cards' }, { label: 'Gráficas', value: 'charts' } ], 'cards', 'changeCardViewMode');
  }, 200);

  rowsHtml += '</div>';

  return Components.renderCollapsibleSection('cs-' + section.id, nombre, 'Análisis de Sedes', rowsHtml);
}

// Iniciar app al cargar ventana
window.onload = initApp;


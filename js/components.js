// Exportamos las funciones de plantillas a window.Components
window.Components = {
  renderCard: function(label, value, type = 'default', percentageValue = null) {
    let containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-slate-400 shadow-sm hover:shadow-md';
    let labelClass = 'text-slate-900';
    let valueClass = 'text-slate-900';
    let percentClass = 'text-slate-600';

    switch (type) {
      case 'ventas':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-primary shadow-sm hover:shadow-md';
        percentClass = 'text-primary';
        break;
      case 'instalado':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-success shadow-sm hover:shadow-md';
        percentClass = 'text-success';
        break;
      case 'pendiente':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-warning shadow-sm hover:shadow-md';
        percentClass = 'text-warning';
        break;
      case 'descartado':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-danger shadow-sm hover:shadow-md';
        percentClass = 'text-danger';
        break;
      case 'oportunidad':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-purple-500 shadow-sm hover:shadow-md';
        percentClass = 'text-purple-600';
        break;
      case 'digital':
        containerClass = 'bg-white border-slate-200 border-t-[5px] border-t-info shadow-sm hover:shadow-md';
        percentClass = 'text-info';
        break;
      case 'meta':
        containerClass = 'bg-slate-50 border-slate-300 border-t-[5px] border-t-brand-slate shadow-sm';
        labelClass = 'text-slate-900 font-black';
        percentClass = 'text-slate-500';
        break;
    }

    const formattedValue = typeof value === 'number' ? Calculations.formatNum(value) : value;
    const percentHtml = percentageValue ? `<span class="${percentClass} text-percentage font-black px-1 leading-none inline-block transition-colors">${percentageValue}</span>` : '';

    return `
      <div class="${containerClass} rounded-xl border p-3 md:p-4 flex flex-col items-center text-center transition-all duration-300 w-full mx-auto justify-between h-full min-h-[90px] group">
        <div class="w-full flex-1 flex flex-col justify-start">
          <div class="flex flex-col items-center justify-center gap-2 mb-2">
            <span class="${labelClass} text-label-caps line-clamp-1 antialiased">${label}</span>
            ${percentHtml}
          </div>
        </div>
        <span class="${valueClass} text-metric-sm leading-none mt-auto py-1">${formattedValue}</span>
      </div>
    `;
  },

  renderTable: function(rows, totals, title, rightContentId) {
    const fn = Calculations.formatNum;
    
    let tableHtml = `
    <div class="mb-6 p-4 bg-white rounded-2xl border border-slate-100 overflow-hidden">
      ${title ? `
        <div class="flex items-center justify-between mb-5 px-1">
          <div class="flex items-center gap-3">
            <div class="w-1.5 h-5 bg-slate-400 rounded-full"></div>
            <h4 class="text-base md:text-lg font-black text-slate-900 tracking-tight uppercase">${title}</h4>
          </div>
          <div id="${rightContentId || ''}"></div>
        </div>
      ` : ''}
      <div class="overflow-x-auto scrollbar-thin scrollbar-thumb-slate-200">
        <table class="w-full text-[16px] text-left text-slate-600 border-collapse">
          <thead class="text-[16px] text-white uppercase bg-slate-900 sticky top-0 z-10">
            <tr>
              <th rowspan="2" class="px-3 py-2 border-b border-r border-slate-700 min-w-[80px]">Tipo</th>
              <th rowspan="2" class="px-3 py-2 border-b border-r border-slate-700 min-w-[120px]">Ubicación</th>
              <th rowspan="2" class="px-3 py-2 text-right border-b border-r border-slate-700 tracking-wider">Meta</th>
              <th rowspan="2" class="px-3 py-2 text-center border-b border-r border-slate-700">Servs.</th>
              <th colspan="2" class="px-3 py-2 text-center border-b border-r border-slate-700">Ventas</th>
              <th colspan="2" class="px-3 py-2 text-center border-b border-r border-slate-700">Instalados</th>
              <th colspan="2" class="px-3 py-2 text-center border-b border-r border-slate-700">Pendientes</th>
              <th colspan="2" class="px-3 py-2 text-center border-b border-r border-slate-700">Descartados</th>
              <th rowspan="2" class="px-3 py-2 text-right border-b border-r border-slate-700">Oportunidad</th>
              <th rowspan="2" class="px-3 py-2 text-right border-b border-r border-slate-700">Digital</th>
            </tr>
            <tr class="bg-slate-800 text-[12px]">
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium">Con Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium">Sin Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Con Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Sin Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Con Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Sin Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Con Adic.</th>
              <th class="px-2 py-1.5 text-right border-b border-r border-slate-700 font-medium whitespace-nowrap">Sin Adic.</th>
            </tr>
          </thead>
          <tbody>
    `;

    rows.forEach((row, index) => {
      const pInstCon = Calculations.calcPercentage(row.instaladoAdiciones, row.meta);
      const pInstSin = Calculations.calcPercentage(row.instalado, row.meta);
      const pPendCon = Calculations.calcPercentage(row.pendienteAdiciones, row.meta);
      const pPendSin = Calculations.calcPercentage(row.pendiente, row.meta);
      const pDescCon = Calculations.calcPercentage(row.descartadoAdiciones, row.meta);
      const pDescSin = Calculations.calcPercentage(row.descartado, row.meta);
      const pOport = Calculations.calcPercentage(row.oportunidad, row.meta);
      const pDigit = Calculations.calcPercentage(row.digital, row.meta);

      const isAgencias = row.tipo === 'Agencias';
      const bgTypeClass = isAgencias ? 'bg-slate-50 text-purple-700 border-purple-100' : 'bg-slate-50 text-emerald-700 border-emerald-100';
      const trClass = index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50';

      tableHtml += `
        <tr class="${trClass} border-b border-slate-100 hover:bg-slate-100/50 transition-colors">
          <td class="px-3 py-2.5 border-r border-slate-100">
            <span class="px-1.5 py-0.5 rounded text-[14px] font-black uppercase tracking-wide border ${bgTypeClass}">${row.tipo}</span>
          </td>
          <td class="px-3 py-2.5 font-bold text-slate-800 border-r border-slate-100">${row.ubicacion}</td>
          <td class="px-3 py-2.5 text-right font-bold border-r border-slate-100 text-slate-800">${fn(row.meta)}</td>
          <td class="px-3 py-2.5 text-center border-r border-slate-100 font-bold text-slate-800">${row.servicios}</td>
          
          <td class="px-2 py-2.5 text-right font-bold border-r border-slate-100 text-slate-800">${fn(row.ventasAdicionales)}</td>
          <td class="px-2 py-2.5 text-right font-bold border-r border-slate-100 text-slate-800">${fn(row.ventasSinAdicionales)}</td>
          
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.instaladoAdiciones)}</span>
              <span class="text-[14px] font-bold text-emerald-700 w-11 text-center leading-none tracking-tighter">${pInstCon}</span>
            </div>
          </td>
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.instalado)}</span>
              <span class="text-[14px] font-bold text-emerald-700 w-11 text-center leading-none tracking-tighter">${pInstSin}</span>
            </div>
          </td>
          
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.pendienteAdiciones)}</span>
              <span class="text-[14px] font-bold text-amber-700 w-11 text-center leading-none tracking-tighter">${pPendCon}</span>
            </div>
          </td>
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.pendiente)}</span>
              <span class="text-[14px] font-bold text-amber-700 w-11 text-center leading-none tracking-tighter">${pPendSin}</span>
            </div>
          </td>
          
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.descartadoAdiciones)}</span>
              <span class="text-[14px] font-bold text-rose-700 w-11 text-center leading-none tracking-tighter">${pDescCon}</span>
            </div>
          </td>
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5">
              <span class="font-bold text-slate-800">${fn(row.descartado)}</span>
              <span class="text-[14px] font-bold text-rose-700 w-11 text-center leading-none tracking-tighter">${pDescSin}</span>
            </div>
          </td>
          
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5 text-blue-800">
              <span class="font-bold text-slate-800">${fn(row.oportunidad)}</span>
              <span class="text-[14px] font-bold text-blue-800 w-11 text-center leading-none">${pOport}</span>
            </div>
          </td>
          <td class="px-2 py-2.5 border-r border-slate-100">
            <div class="flex items-center justify-end gap-1.5 text-indigo-800">
              <span class="font-bold text-slate-800">${fn(row.digital)}</span>
              <span class="text-[14px] font-bold text-indigo-800 w-11 text-center leading-none">${pDigit}</span>
            </div>
          </td>
        </tr>
      `;
    });

    if (totals) {
      tableHtml += `
          </tbody>
          <tfoot class="bg-slate-900 text-white font-mono text-[16px]">
            <tr class="divide-x divide-slate-700 border-t-2 border-slate-700">
              <td colspan="2" class="px-3 py-3 font-black text-center tracking-widest leading-none">TOTAL</td>
              <td class="px-3 py-3 text-right">${fn(totals.meta)}</td>
              <td class="px-3 py-3 text-center font-bold">${totals.servicios}</td>
              <td class="px-2 py-3 text-right font-bold">${fn(totals.ventasAdicionales)}</td>
              <td class="px-2 py-3 text-right font-bold">${fn(totals.ventasSinAdicionales)}</td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span>${fn(totals.instaladoAdiciones)}</span>
                  <span class="text-[14px] font-bold text-emerald-400 w-11 text-center leading-none">${totals.porcInstaladoConAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span>${fn(totals.instalado)}</span>
                  <span class="text-[14px] font-bold text-emerald-400 w-11 text-center leading-none">${totals.porcInstaladoSinAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span>${fn(totals.pendienteAdiciones)}</span>
                  <span class="text-[14px] font-bold text-amber-400 w-11 text-center leading-none">${totals.porcPendienteConAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span>${fn(totals.pendiente)}</span>
                  <span class="text-[14px] font-bold text-amber-400 w-11 text-center leading-none">${totals.porcPendienteSinAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span class="text-white/90">${fn(totals.descartadoAdiciones)}</span>
                  <span class="text-[14px] font-bold text-rose-400 w-11 text-center leading-none">${totals.porcDescartadoConAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span class="text-white/90">${fn(totals.descartado)}</span>
                  <span class="text-[14px] font-bold text-rose-400 w-11 text-center leading-none">${totals.porcDescartadoSinAdic}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span class="text-white/90">${fn(totals.oportunidad)}</span>
                  <span class="text-[14px] font-bold text-blue-400 w-11 text-center leading-none">${totals.porcOportunidad}</span>
                </div>
              </td>
              <td class="px-2 py-3">
                <div class="flex items-center justify-end gap-1.5">
                  <span class="text-white/90">${fn(totals.digital)}</span>
                  <span class="text-[14px] font-bold text-indigo-400 w-11 text-center leading-none">${totals.porcDigital}</span>
                </div>
              </td>
            </tr>
          </tfoot>
      `;
    }

    tableHtml += `
        </table>
      </div>
    </div>
    `;

    return tableHtml;
  },

  renderMetricSection: function(sectionTitle, data, isSinAdiciones) {
    return `
      <div class="space-y-4">
        <div class="flex items-center gap-3 px-1">
          <div class="w-1.5 h-6 bg-slate-300 rounded-full"></div>
          <h5 class="text-h-sub">${sectionTitle}</h5>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          ${this.renderCard("Cantidad", data.servicios)}
          ${this.renderCard("Venta", data.venta, "ventas")}
          ${this.renderCard("Instalado", data.instalado, "instalado", data.calcPct(data.instalado))}
          ${this.renderCard("Pendiente", data.pendiente, "pendiente", data.calcPct(data.pendiente))}
          ${this.renderCard("Descartado", data.descartado, "descartado", data.calcPct(data.descartado))}
          ${this.renderCard("Oportunidad", data.oportunidad, "oportunidad", data.calcPct(data.oportunidad))}
          ${this.renderCard("Digital", data.digital, "digital", data.calcPct(data.digital))}
        </div>
      </div>
    `;
  },

  renderCardGroup: function(totals, title, idPrefix) {
    if (!totals) return '';
    const section1 = {
      servicios: totals.servicios,
      venta: totals.ventasAdicionales,
      instalado: totals.instaladoAdiciones,
      pendiente: totals.pendienteAdiciones,
      descartado: totals.descartadoAdiciones,
      oportunidad: totals.oportunidad,
      digital: totals.digital,
      calcPct: (part) => Calculations.calcPercentage(part, totals.meta)
    };
    const section2 = {
      servicios: totals.servicios,
      venta: totals.ventasSinAdicionales,
      instalado: totals.instalado,
      pendiente: totals.pendiente,
      descartado: totals.descartado,
      oportunidad: totals.oportunidad,
      digital: totals.digital,
      calcPct: (part) => Calculations.calcPercentage(part, totals.meta)
    };

    return `
      <div class="space-y-6">
        <div id="${idPrefix}-cards-header" class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5 px-1">
          <div class="flex-1">
            <div class="w-40 md:w-48">
              ${this.renderCard("METAS", totals.meta, "meta")}
            </div>
          </div>
          <div class="shrink-0" id="${idPrefix}-selector-container"></div>
        </div>
        
        <div id="${idPrefix}-cards-content" class="space-y-8 pt-2">
          ${this.renderMetricSection("ESCENARIO: CON ADICIONALES", section1, false)}
          ${this.renderMetricSection("ESCENARIO: SIN ADICIONALES", section2, true)}
        </div>
        <div id="${idPrefix}-charts-content" class="card-inner hidden">
           <!-- Renderizado por Chart.js mas adelante -->
        </div>
      </div>
    `;
  },

  renderCollapsibleSection: function(id, title, subtitle, innerHTML, isExpanded = true, iconColor = "bg-blue-600") {
    return `
      <div id="${id}" class="collapsible-container transition-all duration-300 ${isExpanded ? 'space-y-4' : 'space-y-0'}">
        <div 
          class="collapsible-header flex items-center justify-between p-3 rounded-xl border border-slate-200 cursor-pointer group transition-all ${isExpanded ? 'bg-white shadow-sm border-b-transparent rounded-b-none' : 'bg-white hover:bg-slate-50'}"
          onclick="toggleCollapsible('${id}')"
        >
          <div class="flex items-center gap-4">
            <div class="collapsible-icon-wrapper transition-transform duration-300 ${isExpanded ? 'rotate-0' : '-rotate-90'}">
              <svg class="w-5 h-5 text-slate-400 group-hover:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-2 h-7 ${iconColor} rounded-full shadow-sm"></div>
              <div>
                <h3 class="text-h-section leading-none">${title}</h3>
                ${subtitle ? `<p class="text-label-caps mt-1.5">${subtitle}</p>` : ''}
              </div>
            </div>
          </div>
          <span class="collapsible-hint text-label-caps text-primary px-2 ${isExpanded ? 'hidden' : ''}">Click para expandir</span>
        </div>
        
        <div class="collapsible-content overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0'}">
          <div class="space-y-4 p-4 bg-slate-50/10 border-x border-b border-slate-200 rounded-b-2xl">
            ${innerHTML}
          </div>
        </div>
      </div>
    `;
  },

  renderViewSelector: function(id, options, activeValue, onChangeFunctionName) {
    const pOptions = options.map(opt => `
      <button 
        onclick="window.${onChangeFunctionName}('${id}', '${opt.value}')"
        class="flex-1 min-w-[80px] px-3 md:px-4 py-2 flex items-center justify-center gap-2 rounded-lg text-nav-pill transition-all duration-300 relative overflow-hidden group 
        ${activeValue === opt.value ? 'bg-white text-slate-900 shadow-sm border border-slate-200/50' : 'text-slate-500 hover:text-slate-800 hover:bg-white/50 border border-transparent'}"
      >
        <span class="relative z-10">${opt.label}</span>
      </button>
    `).join('');
    
    return `
      <div class="inline-flex bg-slate-100/80 backdrop-blur-md p-1.5 rounded-xl border border-slate-200/50 shadow-inner">
        ${pOptions}
      </div>
    `;
  },

  renderDashboardSkeleton: function() {
    return `
      <div class="space-y-8 animate-pulse">
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          ${[...Array(7)].map(() => `
            <div class="bg-white rounded-xl border border-slate-100 p-4 h-[100px] flex flex-col justify-between">
              <div class="bg-slate-200 rounded-xl h-3 w-2/3 mx-auto"></div>
              <div class="bg-slate-200 rounded-xl h-6 w-full mt-2"></div>
            </div>
          `).join('')}
        </div>
        <div class="space-y-6">
          <div class="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
             <div class="bg-slate-200 h-8 w-1/3"></div>
             <div class="bg-slate-200 h-20 w-full mt-4"></div>
          </div>
        </div>
      </div>
    `;
  },
  
  renderError: function(msg) {
    return `
      <div class="min-h-[400px] flex flex-col items-center justify-center text-center p-6 bg-white rounded-3xl border border-rose-100 shadow-sm">
        <div class="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mb-6 text-rose-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h3 class="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight">Error de Conexión</h3>
        <p class="text-slate-500 max-w-md mb-8 font-medium">${msg}</p>
        <button onclick="window.initApp()" class="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200">
          Reintentar Conexión
        </button>
      </div>
    `;
  },
  
  renderChartView: function(idPrefix, title, isCompact = false) {
    return `
      <div class="bg-white rounded-2xl p-4 border border-gray-100 transition-all duration-300">
        <div class="flex flex-col lg:flex-row lg:items-center justify-between mb-5 px-1 border-b border-slate-50 pb-4 gap-4">
          <div class="flex items-center gap-3">
            <div class="w-1.5 h-5 bg-slate-400 rounded-full"></div>
            <h4 class="text-base md:text-lg font-black text-slate-900 tracking-tight uppercase">${title}</h4>
          </div>
          <div class="flex flex-col sm:flex-row items-center gap-3">
            <div class="flex flex-wrap items-center justify-center md:justify-end gap-3 bg-slate-50 p-1 rounded-xl border border-slate-200 shadow-inner">
               <div class="inline-flex bg-white/50 p-0.5 rounded-lg" id="${idPrefix}-filter-mode">
                 <!-- Botones de filtro de grafica insertados via JS -->
               </div>
               <div class="h-4 w-px bg-slate-200 mx-1"></div>
               <div class="flex items-center" id="${idPrefix}-right-content"></div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col">
            <h4 class="text-[16px] font-black text-slate-900 mb-4 uppercase tracking-tight">Comparativa de Ventas</h4>
            <div class="h-[220px] w-full relative"><canvas id="${idPrefix}-chart-ventas"></canvas></div>
          </div>
          <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col">
            <h4 class="text-[16px] font-black text-slate-900 mb-4 uppercase tracking-tight">Eficiencia de Instalación</h4>
            <div class="h-[220px] w-full relative"><canvas id="${idPrefix}-chart-inst"></canvas></div>
          </div>
          <div class="bg-white p-4 rounded-xl border border-slate-200 flex flex-col">
            <h4 class="text-[16px] font-black text-slate-900 mb-4 uppercase tracking-tight">Volumen de Servicios</h4>
            <div class="h-[220px] w-full relative"><canvas id="${idPrefix}-chart-serv"></canvas></div>
          </div>
        </div>
      </div>
    `;
  }
};

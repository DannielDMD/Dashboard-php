<?php
require_once 'functions.php';

function renderCard($label, $value, $type = 'default', $percentageValue = null) {
    $cardClass = 'card';
    if ($type !== 'default') {
        $cardClass .= ' card-' . $type;
    }

    $formattedValue = is_numeric($value) ? formatNum($value) : htmlspecialchars($value);
    $percentHtml = $percentageValue ? '<span class="card-percent">'.htmlspecialchars($percentageValue).'</span>' : '';

    return '
      <div class="'.$cardClass.'">
        <div class="card-header">
            <span class="card-label">'.htmlspecialchars($label).'</span>
            '.$percentHtml.'
        </div>
        <span class="card-value">'.$formattedValue.'</span>
      </div>
    ';
}

function renderTable($rows, $totals, $title, $rightContentId = '') {
    $tableHtml = '<div class="table-container">';
    
    if ($title) {
        $tableHtml .= '
        <div class="table-header">
          <h4 class="table-title">'.htmlspecialchars($title).'</h4>
          <div id="'.$rightContentId.'"></div>
        </div>
        ';
    }

    $tableHtml .= '
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th rowspan="2">Tipo</th>
              <th rowspan="2">Ubicación</th>
              <th rowspan="2" class="text-right">Meta</th>
              <th rowspan="2" class="text-center">Servs.</th>
              <th colspan="2" class="text-center">Ventas</th>
              <th colspan="2" class="text-center">Instalados</th>
              <th colspan="2" class="text-center">Pendientes</th>
              <th colspan="2" class="text-center">Descartados</th>
              <th rowspan="2" class="text-right">Oportunidad</th>
              <th rowspan="2" class="text-right">Digital</th>
            </tr>
            <tr class="subheader">
              <th class="text-right">Con Adic.</th>
              <th class="text-right">Sin Adic.</th>
              <th class="text-right">Con Adic.</th>
              <th class="text-right">Sin Adic.</th>
              <th class="text-right">Con Adic.</th>
              <th class="text-right">Sin Adic.</th>
              <th class="text-right">Con Adic.</th>
              <th class="text-right">Sin Adic.</th>
            </tr>
          </thead>
          <tbody>
    ';

    foreach ($rows as $index => $row) {
        $pInstCon = calcPercentage($row['instaladoAdiciones'], $row['meta']);
        $pInstSin = calcPercentage($row['instalado'], $row['meta']);
        $pPendCon = calcPercentage($row['pendienteAdiciones'], $row['meta']);
        $pPendSin = calcPercentage($row['pendiente'], $row['meta']);
        $pDescCon = calcPercentage($row['descartadoAdiciones'], $row['meta']);
        $pDescSin = calcPercentage($row['descartado'], $row['meta']);
        $pOport = calcPercentage($row['oportunidad'], $row['meta']);
        $pDigit = calcPercentage($row['digital'], $row['meta']);

        $isAgencias = $row['tipo'] === 'Agencias';
        $badgeClass = $isAgencias ? 'badge-agencias' : 'badge-directo';

        $tableHtml .= '
        <tr>
          <td><span class="badge '.$badgeClass.'">'.htmlspecialchars($row['tipo']).'</span></td>
          <td class="font-bold">'.htmlspecialchars($row['ubicacion']).'</td>
          <td class="text-right font-bold">'.formatNum($row['meta']).'</td>
          <td class="text-center font-bold">'.htmlspecialchars($row['servicios']).'</td>
          
          <td class="text-right font-bold">'.formatNum($row['ventasAdicionales']).'</td>
          <td class="text-right font-bold">'.formatNum($row['ventasSinAdicionales']).'</td>
          
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['instaladoAdiciones']).'</span>
              <span class="cell-percent text-success">'.$pInstCon.'</span>
            </div>
          </td>
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['instalado']).'</span>
              <span class="cell-percent text-success">'.$pInstSin.'</span>
            </div>
          </td>
          
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['pendienteAdiciones']).'</span>
              <span class="cell-percent text-warning">'.$pPendCon.'</span>
            </div>
          </td>
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['pendiente']).'</span>
              <span class="cell-percent text-warning">'.$pPendSin.'</span>
            </div>
          </td>
          
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['descartadoAdiciones']).'</span>
              <span class="cell-percent text-danger">'.$pDescCon.'</span>
            </div>
          </td>
          <td>
            <div class="cell-flex">
              <span class="font-bold">'.formatNum($row['descartado']).'</span>
              <span class="cell-percent text-danger">'.$pDescSin.'</span>
            </div>
          </td>
          
          <td>
            <div class="cell-flex">
              <span class="font-bold text-info">'.formatNum($row['oportunidad']).'</span>
              <span class="cell-percent text-info">'.$pOport.'</span>
            </div>
          </td>
          <td>
            <div class="cell-flex">
              <span class="font-bold text-purple">'.formatNum($row['digital']).'</span>
              <span class="cell-percent text-purple">'.$pDigit.'</span>
            </div>
          </td>
        </tr>
        ';
    }

    if ($totals) {
        $tableHtml .= '
          </tbody>
          <tfoot>
            <tr>
              <td colspan="2" class="text-center font-bold">TOTAL</td>
              <td class="text-right">'.formatNum($totals['meta']).'</td>
              <td class="text-center font-bold">'.$totals['servicios'].'</td>
              <td class="text-right font-bold">'.formatNum($totals['ventasAdicionales']).'</td>
              <td class="text-right font-bold">'.formatNum($totals['ventasSinAdicionales']).'</td>
              <td>
                <div class="cell-flex">
                  <span>'.formatNum($totals['instaladoAdiciones']).'</span>
                  <span class="cell-percent text-success">'.$totals['porcInstaladoConAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span>'.formatNum($totals['instalado']).'</span>
                  <span class="cell-percent text-success">'.$totals['porcInstaladoSinAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span>'.formatNum($totals['pendienteAdiciones']).'</span>
                  <span class="cell-percent text-warning">'.$totals['porcPendienteConAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span>'.formatNum($totals['pendiente']).'</span>
                  <span class="cell-percent text-warning">'.$totals['porcPendienteSinAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span class="text-white">'.formatNum($totals['descartadoAdiciones']).'</span>
                  <span class="cell-percent text-danger">'.$totals['porcDescartadoConAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span class="text-white">'.formatNum($totals['descartado']).'</span>
                  <span class="cell-percent text-danger">'.$totals['porcDescartadoSinAdic'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span class="text-white">'.formatNum($totals['oportunidad']).'</span>
                  <span class="cell-percent text-info">'.$totals['porcOportunidad'].'</span>
                </div>
              </td>
              <td>
                <div class="cell-flex">
                  <span class="text-white">'.formatNum($totals['digital']).'</span>
                  <span class="cell-percent text-purple">'.$totals['porcDigital'].'</span>
                </div>
              </td>
            </tr>
          </tfoot>
    ';
    }

    $tableHtml .= '
        </table>
      </div>
    </div>
    ';

    return $tableHtml;
}

function renderMetricSection($sectionTitle, $data) {
    return '
      <div class="metrics-section">
        <h5 class="metrics-section-title">'.htmlspecialchars($sectionTitle).'</h5>
        <div class="cards-grid">
          '.renderCard("Cantidad", $data['servicios']).'
          '.renderCard("Venta", $data['venta'], "ventas").'
          '.renderCard("Instalado", $data['instalado'], "instalado", $data['calcPct']($data['instalado'])).'
          '.renderCard("Pendiente", $data['pendiente'], "pendiente", $data['calcPct']($data['pendiente'])).'
          '.renderCard("Descartado", $data['descartado'], "descartado", $data['calcPct']($data['descartado'])).'
          '.renderCard("Oportunidad", $data['oportunidad'], "oportunidad", $data['calcPct']($data['oportunidad'])).'
          '.renderCard("Digital", $data['digital'], "digital", $data['calcPct']($data['digital'])).'
        </div>
      </div>
    ';
}

function renderCardGroup($totals, $title, $idPrefix) {
    if (!$totals) return '';
    $section1 = [
        'servicios' => $totals['servicios'],
        'venta' => $totals['ventasAdicionales'],
        'instalado' => $totals['instaladoAdiciones'],
        'pendiente' => $totals['pendienteAdiciones'],
        'descartado' => $totals['descartadoAdiciones'],
        'oportunidad' => $totals['oportunidad'],
        'digital' => $totals['digital'],
        'calcPct' => function($part) use ($totals) { return calcPercentage($part, $totals['meta']); }
    ];
    $section2 = [
        'servicios' => $totals['servicios'],
        'venta' => $totals['ventasSinAdicionales'],
        'instalado' => $totals['instalado'],
        'pendiente' => $totals['pendiente'],
        'descartado' => $totals['descartado'],
        'oportunidad' => $totals['oportunidad'],
        'digital' => $totals['digital'],
        'calcPct' => function($part) use ($totals) { return calcPercentage($part, $totals['meta']); }
    ];

    return '
      <div>
        <div id="'.$idPrefix.'-cards-header" class="totals-header">
           '.renderCard("METAS", $totals['meta'], "meta").'
           <div id="'.$idPrefix.'-selector-container"></div>
        </div>
        
        <div id="'.$idPrefix.'-cards-content">
          '.renderMetricSection("ESCENARIO: CON ADICIONALES", $section1).'
          '.renderMetricSection("ESCENARIO: SIN ADICIONALES", $section2).'
        </div>
      </div>
    ';
}

function renderCollapsibleSection($id, $title, $subtitle, $innerHTML, $isExpanded = true, $iconColor = "") {
    $collapsedClass = $isExpanded ? '' : ' collapsed';

    return '
      <div id="'.$id.'" class="collapsible'.$collapsedClass.'">
        <div 
          class="collapsible-header"
          onclick="toggleCollapsible(\''.$id.'\')"
        >
          <div class="collapsible-header-left">
            <svg class="collapsible-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M19 9l-7 7-7-7" />
            </svg>
            <div>
              <h3 class="section-title">'.htmlspecialchars($title).'</h3>
              '.($subtitle ? '<p class="section-subtitle">'.htmlspecialchars($subtitle).'</p>' : '').'
            </div>
          </div>
          <span class="collapsible-hint">Click para expandir</span>
        </div>
        
        <div class="collapsible-content">
          '.$innerHTML.'
        </div>
      </div>
    ';
}

function renderTableSection($section) {
    if (!$section || !isset($section['ubicaciones'])) return '';

    $nombre = $section['nombre'];
    $ubicaciones = $section['ubicaciones'];
    
    $allRowsInSection = [];
    foreach ($ubicaciones as $u) {
        foreach ($u['filas'] as $f) {
            $allRowsInSection[] = $f;
        }
    }
    
    $sectionTotals = calculateTotals($allRowsInSection);
    
    $rowsHtml = '<div>';
    
    foreach ($ubicaciones as $i => $u) {
        $locTotals = calculateTotals($u['filas']);
        $uid = 'sec-' . htmlspecialchars($section['id']) . '-' . $i;
        
        $tableHtml = renderTable($u['filas'], $locTotals, $u['nombre'], $uid.'-selector-inner');
        
        $rowsHtml .= '
          <div id="'.$uid.'-container">
            '.$tableHtml.'
          </div>
          <div id="'.$uid.'-selector" class="hidden"></div>
        ';
    }

    $rowsHtml .= '
      <div style="margin-top: 2rem; border-top: 1px solid #e2e8f0; padding-top: 2rem;">
         '.renderCardGroup($sectionTotals, $nombre . ' Total', 'cg-' . htmlspecialchars($section['id'])).'
      </div>
    ';
    
    $rowsHtml .= '</div>';
    
    return renderCollapsibleSection('cs-' . htmlspecialchars($section['id']), $nombre, 'Análisis de Sedes', $rowsHtml);
}

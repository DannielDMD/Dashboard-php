<?php

function formatNum($val) {
    if (!is_numeric($val)) $val = 0;
    return number_format($val, 0, ',', '.');
}

function calcPercentage($part, $whole) {
    if (!$whole || $whole == 0) return "0%";
    return number_format(($part / $whole) * 100, 1, ',', '.') . "%";
}

function calculateTotals($rows) {
    $totals = [
        'meta' => 0,
        'ventasAdicionales' => 0,
        'ventasSinAdicionales' => 0,
        'servicios' => 0,
        'instalado' => 0,
        'pendiente' => 0,
        'oportunidad' => 0,
        'digital' => 0,
        'descartado' => 0,
        'descartadoAdiciones' => 0,
        'instaladoAdiciones' => 0,
        'pendienteAdiciones' => 0
    ];

    foreach ($rows as $row) {
        $totals['meta'] += $row['meta'] ?? 0;
        $totals['ventasAdicionales'] += $row['ventasAdicionales'] ?? 0;
        $totals['ventasSinAdicionales'] += $row['ventasSinAdicionales'] ?? 0;
        $totals['servicios'] += $row['servicios'] ?? 0;
        $totals['instalado'] += $row['instalado'] ?? 0;
        $totals['pendiente'] += $row['pendiente'] ?? 0;
        $totals['oportunidad'] += $row['oportunidad'] ?? 0;
        $totals['digital'] += $row['digital'] ?? 0;
        $totals['descartado'] += $row['descartado'] ?? 0;
        $totals['descartadoAdiciones'] += $row['descartadoAdiciones'] ?? 0;
        $totals['instaladoAdiciones'] += $row['instaladoAdiciones'] ?? 0;
        $totals['pendienteAdiciones'] += $row['pendienteAdiciones'] ?? 0;
    }

    $totals['porcInstaladoConAdic'] = calcPercentage($totals['instaladoAdiciones'], $totals['meta']);
    $totals['porcInstaladoSinAdic'] = calcPercentage($totals['instalado'], $totals['meta']);
    $totals['porcPendienteConAdic'] = calcPercentage($totals['pendienteAdiciones'], $totals['meta']);
    $totals['porcPendienteSinAdic'] = calcPercentage($totals['pendiente'], $totals['meta']);
    $totals['porcDescartadoConAdic'] = calcPercentage($totals['descartadoAdiciones'], $totals['meta']);
    $totals['porcDescartadoSinAdic'] = calcPercentage($totals['descartado'], $totals['meta']);
    $totals['porcOportunidad'] = calcPercentage($totals['oportunidad'], $totals['meta']);
    $totals['porcDigital'] = calcPercentage($totals['digital'], $totals['meta']);

    return $totals;
}

// FlatMap Helper
function getAllRows($data) {
    $rows = [];
    foreach ($data as $section) {
        foreach ($section['ubicaciones'] as $ubicacion) {
            foreach ($ubicacion['filas'] as $fila) {
                $rows[] = $fila;
            }
        }
    }
    return $rows;
}

function getRowsBySectionId($data, $sectionIds) {
    $rows = [];
    foreach ($data as $section) {
        if (in_array($section['id'], $sectionIds)) {
            foreach ($section['ubicaciones'] as $ubicacion) {
                foreach ($ubicacion['filas'] as $fila) {
                    $rows[] = $fila;
                }
            }
        }
    }
    return $rows;
}

<?php
require_once 'includes/functions.php';
require_once 'includes/components.php';

// Load data
$jsonData = file_get_contents(__DIR__ . '/data/data.json');
if (!$jsonData) {
    die("Datos vacíos o no encontrados");
}
$data = json_decode($jsonData, true);
if (!$data) {
    die("Error decodificando los datos JSON");
}

$allRows = getAllRows($data);
$globalTotals = calculateTotals($allRows);

$bogotaRows = getRowsBySectionId($data, ['g1', 'g2']);
$bogotaCombinedTotals = null;
if (!empty($bogotaRows)) {
    $bogotaCombinedTotals = calculateTotals($bogotaRows);
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cuadro de Ventas Nacional - PHP Version</title>

    <!-- CSS Generado Estático -->
    <link rel="stylesheet" href="assets/css/styles.css">
</head>

<body>

    <div class="app-wrapper">
        <main id="main-content" class="app-main">

            <?php
            // 1. General Colombia
            echo '<section class="section">';
            echo renderCollapsibleSection(
                'g-col',
                'General Colombia',
                'Monitoreo de Objetivos y Cumplimiento',
                renderCardGroup($globalTotals, 'General Colombia', 'globalTotals')
            );
            echo '</section>';

            // 2. Bogotá (Grupos 1 y 2)
            echo '<section class="section">';
            foreach ($data as $sec) {
                if ($sec['id'] === 'g1' || $sec['id'] === 'g2') {
                    echo renderTableSection($sec);
                }
            }

            // Consolidado Bogotá
            if ($bogotaCombinedTotals) {
                $internalHtml = '<div>';
                $internalHtml .= renderCardGroup($bogotaCombinedTotals, 'Totales Bogotá', 'bogotaTotals');
                $internalHtml .= '</div>';
                echo renderCollapsibleSection('bog-tot', 'Consolidado Bogotá (G1 + G2)', 'Comparativa Operativa y Totales', $internalHtml, true);
            }
            echo '</section>';

            // 3. Regionales / Otros
            echo '<section class="section">';
            foreach ($data as $sec) {
                if ($sec['id'] !== 'g1' && $sec['id'] !== 'g2') {
                    echo renderTableSection($sec);
                }
            }
            echo '</section>';
            ?>

        </main>
    </div>

    <script src="assets/js/script.js"></script>
</body>

</html>
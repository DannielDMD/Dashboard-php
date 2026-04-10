const fs = require('fs');

const dataJsCode = fs.readFileSync('c:\\Users\\Dev\\Documents\\Prueba-4D\\js\\data.js', 'utf8');

// Use a simple trick to evaluate it
const window = {};
eval(dataJsCode);

fs.mkdirSync('c:\\Users\\Dev\\Documents\\Prueba-4D\\php-version\\data', { recursive: true });
fs.writeFileSync('c:\\Users\\Dev\\Documents\\Prueba-4D\\php-version\\data\\data.json', JSON.stringify(window.DASHBOARD_DATA, null, 2));

console.log("Converted data.js to data.json");

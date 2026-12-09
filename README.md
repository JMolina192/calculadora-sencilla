# Calculadora sencilla

Aplicación web independiente para realizar operaciones aritméticas básicas. Desarrollada con HTML, CSS y JavaScript, sin dependencias externas.

## Características

- Suma, resta, multiplicación y división.
- Admite números negativos y decimales.
- Validación de entradas y manejo de división entre cero.
- Diseño adaptable y botón para limpiar los campos.

## Ejecución

Descarga o clona el repositorio y abre `index.html` en un navegador moderno. No requiere instalación ni servidor.

## Uso

Introduce dos números, selecciona una operación y pulsa **Calcular**. Por ejemplo, 8 dividido entre 2 devuelve 4.

## Estructura

- `index.html`: interfaz.
- `style.css`: estilos.
- `script.js`: lógica aritmética y eventos.
- `test.js`: pruebas automatizadas.

## Pruebas

Con Node.js instalado, ejecuta `node test.js` desde la carpeta del proyecto.

Los cálculos utilizan números de punto flotante de JavaScript; la presentación redondea a 15 cifras significativas.

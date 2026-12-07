# Obelisca | Joyería contemporánea

Es un simulador de compra online de Obelisca, una marca ficticia de joyería contemporánea porteña que creé para el trabajo final de la Diplomatura en Diseño UX/UI de Coderhouse.

El proyecto es realizado en el marco de aprendizaje de la materia **JavaScript**, dentro de la Diplomatura de "Full Stack Development" de Coderhouse. Lo voy construyendo entrega a entrega, con la idea de que termine siendo el e-commerce de la marca.

## Sitio publicado

[agostinatolotti.github.io/proyecto-js-agostinatolotti](https://agostinatolotti.github.io/proyecto-js-agostinatolotti/)

Está publicado en GitHub Pages. También se puede abrir el archivo "index.html" directamente en el navegador.

## Cómo funciona

1. El usuario elige piezas, en plata u oro, escribiendo su número en el menú y apretando "Aceptar". Puede agregar la misma pieza varias veces mientras haya stock.
2. Escribe "carrito" para ver lo que lleva, "deshacer" para sacar la última pieza o "eliminar" para elegir cuál sacar.
3. Escribe "continuar" para terminar la compra.
4. Ve el resumen con las piezas, el envío y el total. Superando $1.000.000 el envío es gratis.

## Decisiones de la Pre-entrega 5

- Armé la clase `Pieza` con nombre, colección, precio, stock y material, y ahora cada pieza del catálogo es una instancia creada con `new`.
- Quise que cada pieza venga en plata y en oro. Cada versión es una instancia aparte con su propio stock.
- Saqué los dos arrays de antes y quedó uno solo, `piezas`, con todos los objetos. Ya no necesito `indexOf` para encontrar el precio cuando el usuario deshace.
- `vender()` resta una unidad del stock cuando la pieza entra al carrito, y `devolver()` la suma de nuevo si el usuario deshace, elimina o cancela.
- Si no queda stock, aviso y la pieza no se agrega.
- Por la devolución de la 4, sumé el Anillo Navidad al principio del catálogo con `unshift` y la opción "eliminar", que saca cualquier pieza del carrito con `splice`.
- Agregué la opción "carrito" para ver lo que llevás antes de terminar, y pasé las instrucciones arriba del menú porque abajo no se llegaban a leer.
- Al final muestro por consola cómo quedó el stock de cada una, para chequear que los métodos funcionan.

## Tecnologías

- HTML5
- JavaScript

## Cronología

Creación de la marca Obelisca: 15/05/2026.

Creación del repositorio: 29/10/2026.

| Entrega       | Tema                                                                       | Fecha      |
| ------------- | -------------------------------------------------------------------------- | ---------- |
| Pre-entrega 1 | Primeros pasos con JavaScript: calculadora de IMC                          | 29/10/2026 |
| Pre-entrega 2 | Lógica de programación y control de flujo: simulador de compra de Obelisca | 16/11/2026 |
| Pre-entrega 3 | Funciones e integración de lógica: simulador organizado en funciones       | 16/11/2026 |
| Pre-entrega 4 | Uso e interacción con Arrays: catálogo y carrito como arrays               | 17/11/2026 |
| Pre-entrega 5 | Instanciando objetos: piezas como instancias de la clase Pieza             | 07/12/2026 |

Autora: Agostina Tolotti.

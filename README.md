# Obelisca | Joyería contemporánea

Es un simulador de compra online de Obelisca, una marca ficticia de joyería contemporánea porteña que creé para el trabajo final de la Diplomatura en Diseño UX/UI de Coderhouse.

El proyecto es realizado en el marco de aprendizaje de la materia **JavaScript**, dentro de la Diplomatura de "Full Stack Development" de Coderhouse. Lo voy construyendo entrega a entrega, con la idea de que termine siendo el e-commerce de la marca.

## Sitio publicado

[agostinatolotti.github.io/proyecto-js-agostinatolotti](https://agostinatolotti.github.io/proyecto-js-agostinatolotti/)

Está publicado en GitHub Pages. También se puede abrir el archivo "index.html" directamente en el navegador.

## Cómo funciona

1. El usuario elige una pieza escribiendo su número en el menú y después el material, plata u oro. Puede agregar la misma pieza varias veces mientras haya stock.
2. Para encontrar piezas puede escribir "buscar" (por nombre), "presupuesto" (hasta un monto) o "exclusivas" (las 3 de mayor precio).
3. Para revisar lo que lleva puede escribir "carrito", "deshacer" para sacar la última pieza o "eliminar" para elegir cuál sacar.
4. Escribe "continuar" para terminar la compra y ve el resumen con las piezas, el envío y el total. Superando $1.000.000 el envío es gratis.

## Decisiones de la Pre-entrega 6

- Ahora la compra va en dos pasos: primero elegís el modelo y después el material. Si queda un solo material disponible, se elige solo.
- `filter` se queda con las versiones del modelo que tienen stock, y `find` trae la pieza exacta según el material que escribe el usuario. También uso `find` para mostrar el precio de cada modelo en el menú.
- Con `map` armo la lista de materiales disponibles y el texto de los resultados de las búsquedas.
- El subtotal lo calcula `reduce`, así que saqué la variable `total` que antes sumaba y restaba a mano.
- Sumé tres opciones nuevas: "buscar" por nombre, "presupuesto" para ver las piezas hasta un monto y "exclusivas", que ordena con `sort` y muestra las 3 de mayor precio.
- Si no queda stock de ninguna pieza, `some` lo detecta y cierra la compra.
- Por la devolución de la 5, `vender()` controla que el stock nunca quede en negativo, y sumé el método `aplicarDescuento(porcentaje)`, que uso para el 10% de la promo de Navidad del Anillo Navidad. El descuento se avisa en el menú y en la página.
- Al final, `forEach` muestra el stock de cada pieza y `reduce` calcula cuánto vale lo que quedó.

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
| Pre-entrega 6 | Funciones de orden superior: búsquedas y filtros sobre el catálogo         | 09/12/2026 |

Autora: Agostina Tolotti.

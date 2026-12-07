// Clases

class Pieza {
  constructor(nombre, coleccion, precio, stock, material) {
    this.nombre = nombre;
    this.coleccion = coleccion;
    this.precio = precio;
    this.stock = stock;
    this.material = material;
  }

  // Acá vender resta una unidad del stock cuando la pieza entra al carrito.
  vender() {
    this.stock = this.stock - 1;
  }

  // Acá devolver suma una unidad al stock si el usuario deshace, elimina o cancela.
  devolver() {
    this.stock = this.stock + 1;
  }
}

// Instancias

// Acá cada pieza en plata y en oro es una instancia distinta, con su propio stock.

const pulsera1Plata = new Pieza(
  "Pulsera N°1",
  "Colección Permanente",
  200000,
  2,
  "Plata",
);
const pulsera1Oro = new Pieza(
  "Pulsera N°1",
  "Colección Permanente",
  200000,
  2,
  "Oro",
);
const anillo1Plata = new Pieza(
  "Anillo N°1",
  "Colección Permanente",
  150000,
  2,
  "Plata",
);
const anillo1Oro = new Pieza(
  "Anillo N°1",
  "Colección Permanente",
  150000,
  2,
  "Oro",
);
const collar1Plata = new Pieza(
  "Collar N°1",
  "Colección Permanente",
  300000,
  2,
  "Plata",
);
const collar1Oro = new Pieza(
  "Collar N°1",
  "Colección Permanente",
  300000,
  2,
  "Oro",
);
const aros1Plata = new Pieza(
  "Aros N°1",
  "Colección Permanente",
  100000,
  2,
  "Plata",
);
const aros1Oro = new Pieza(
  "Aros N°1",
  "Colección Permanente",
  100000,
  2,
  "Oro",
);
const dije1Plata = new Pieza(
  "Dije N°1",
  "Colección Permanente",
  80000,
  2,
  "Plata",
);
const dije1Oro = new Pieza("Dije N°1", "Colección Permanente", 80000, 1, "Oro");

// Catálogo

// Acá junto todas las instancias en un array.

const piezas = [
  pulsera1Plata,
  pulsera1Oro,
  anillo1Plata,
  anillo1Oro,
  collar1Plata,
  collar1Oro,
  aros1Plata,
  aros1Oro,
  dije1Plata,
  dije1Oro,
];

// Pieza destacada

// Acá creo la pieza especial de Navidad y unshift la suma al principio del catálogo, para que aparezca primera en el menú.
const anilloNavidad = new Pieza(
  "Anillo Navidad",
  "Edición Navidad",
  250000,
  1,
  "Oro",
);
piezas.unshift(anilloNavidad);

// Constantes

const montoMinimoEnvioGratis = 1000000;

const costoEnvio = 9999;

// Funciones

// 1. Principio. Muestra el menú y registra la respuesta del usuario, ya adaptada en minúsculas.

function pedirSeleccion(menu) {
  let respuesta = prompt(menu);

  if (respuesta === null) {
    respuesta = "cancelar";
  }

  respuesta = respuesta.toLowerCase();

  return respuesta;
}

// 2. Cálculo de envío

const calcularEnvio = (total) => {
  if (total >= montoMinimoEnvioGratis) {
    return 0;
  } else {
    return costoEnvio;
  }
};

// 3. Total a pagar. Función flecha con retorno implícito: sin llaves ni return porque devuelve directamente la suma.

const calcularTotalFinal = (subtotal, envio) => subtotal + envio;

// 4. Resumen de la compra

function mostrarResumen(carrito, total, envio) {
  // Variable local, solo dentro de esta función.
  let textoEnvio = "gratis";

  if (envio > 0) {
    textoEnvio = "$" + envio;
  }

  let listaPiezas = "";

  for (const pieza of carrito) {
    listaPiezas = listaPiezas + `- ${pieza.nombre} ${pieza.material}\n`;
  }

  alert(
    "Tu compra:\n" +
      listaPiezas +
      "\n" +
      "Llevás " +
      carrito.length +
      " piezas.\n" +
      "Envío: " +
      textoEnvio +
      "\n" +
      "Total a pagar: $" +
      calcularTotalFinal(total, envio),
  );
}

// 5. Menú

function armarMenu(piezas) {
  // Las instrucciones van arriba para que se lean antes de la lista.
  let menu = "Escribí el número de la pieza que querés agregar.\n";
  menu =
    menu +
    "Otras opciones: 'carrito' (ver lo que llevás), 'deshacer' (saca la última), 'eliminar' (elegís cuál sacar) o 'continuar' (terminar).\n\n";
  let numero = 1;

  for (const pieza of piezas) {
    menu =
      menu +
      `${numero}. ${pieza.nombre} - ${pieza.material} - $${pieza.precio}\n`;
    numero = numero + 1;
  }

  return menu;
}

const textoMenu = armarMenu(piezas);

// Variables

let carrito = [];
let total = 0;
let seleccion = "";
let compraCancelada = false;

// Bucles

// 1. Selección. Se repite el menú hasta que el usuario termine.

do {
  seleccion = pedirSeleccion(textoMenu);

  if (seleccion === "continuar") {
    break;
  }

  if (seleccion === "cancelar") {
    if (carrito.length === 0) {
      break;
    }

    const confirmaCancelacion = confirm(
      "Tenés " +
        carrito.length +
        " piezas en tu carrito. ¿Seguro que querés cancelar tu compra?",
    );

    if (confirmaCancelacion) {
      compraCancelada = true;
      // Acá devuelvo al stock cada pieza que estaba en el carrito y después lo vacío.
      for (const pieza of carrito) {
        pieza.devolver();
      }
      carrito = [];
      total = 0;
      break;
    }

    continue;
  }

  if (seleccion === "carrito") {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      continue;
    }

    // Acá recorro el carrito para mostrarle al usuario lo que lleva hasta ahora y el subtotal.
    let listaCarrito = "Tu carrito:\n";

    for (const pieza of carrito) {
      listaCarrito =
        listaCarrito +
        `- ${pieza.nombre} ${pieza.material} - $${pieza.precio}\n`;
    }

    listaCarrito = listaCarrito + `\nSubtotal: $${total}`;

    alert(listaCarrito);
    continue;
  }

  if (seleccion === "deshacer") {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío, no hay nada para deshacer.");
      continue;
    }

    // Acá el pop saca la última pieza del carrito y la guarda en piezaEliminada.
    const piezaEliminada = carrito.pop();
    total = total - piezaEliminada.precio;
    piezaEliminada.devolver();

    alert(
      `Se ha eliminado: ${piezaEliminada.nombre} ${piezaEliminada.material}`,
    );
    continue;
  }

  if (seleccion === "eliminar") {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío, no hay nada para eliminar.");
      continue;
    }

    // Acá armo la lista del carrito con números para que el usuario elija qué pieza eliminar.
    let listaCarrito = "Escribí el número de la pieza que querés eliminar:\n";
    let numeroCarrito = 1;

    for (const pieza of carrito) {
      listaCarrito =
        listaCarrito + `${numeroCarrito}. ${pieza.nombre} ${pieza.material}\n`;
      numeroCarrito = numeroCarrito + 1;
    }

    const posicionEliminar = parseInt(prompt(listaCarrito)) - 1;

    if (!(posicionEliminar >= 0 && posicionEliminar < carrito.length)) {
      alert("Ese número no está en tu carrito.");
      continue;
    }

    // Acá guardo la pieza y splice la saca del carrito desde esa posición (el 1 es la cantidad que saca).
    const piezaAEliminar = carrito[posicionEliminar];
    carrito.splice(posicionEliminar, 1);
    total = total - piezaAEliminar.precio;
    piezaAEliminar.devolver();

    alert(`Eliminaste: ${piezaAEliminar.nombre} ${piezaAEliminar.material}`);
    continue;
  }

  // El -1 es para corregir la posición del array y que coincida con el índice.
  const posicion = parseInt(seleccion) - 1;

  // Acá puse que si la posición no existe en el catálogo (es negativa, se pasa del total de piezas o no es un número), la opción es inválida.
  if (!(posicion >= 0 && posicion < piezas.length)) {
    alert(
      "Opción inválida. Escribí un número del 1 al " +
        piezas.length +
        ', "carrito", "deshacer", "eliminar" o "continuar".',
    );
    continue;
  }

  const piezaElegida = piezas[posicion];

  // Acá si no queda stock se notifica y se vuelve al menú.
  if (piezaElegida.stock === 0) {
    alert(`No queda stock de: ${piezaElegida.nombre} ${piezaElegida.material}`);
    continue;
  }

  // Acá includes revisa si la pieza ya estaba en el carrito para cambiar el mensaje.
  if (carrito.includes(piezaElegida)) {
    alert(
      `Agregaste otra unidad de: ${piezaElegida.nombre} ${piezaElegida.material}`,
    );
  } else {
    alert(`Agregaste: ${piezaElegida.nombre} ${piezaElegida.material}`);
  }

  // Acá push agrega la pieza al carrito y el método vender descuenta el stock.
  carrito.push(piezaElegida);
  piezaElegida.vender();
  total = total + piezaElegida.precio;
} while (seleccion !== "continuar");

// Cierre del simulador

if (compraCancelada) {
  alert("Cancelaste tu compra. ¡Te esperamos pronto!");
} else if (carrito.length === 0) {
  alert("Tu carrito está vacío. ¡Te esperamos pronto!");
} else {
  const envio = calcularEnvio(total);
  mostrarResumen(carrito, total, envio);

  // Registro interno
  console.log(
    "Compra finalizada. Piezas: " +
      carrito.length +
      " | Subtotal: $" +
      total +
      " | Envío: $" +
      envio,
  );
}

// Verificación

// Acá muestro en consola cómo quedó el stock de cada pieza al terminar el simulador.
for (const pieza of piezas) {
  console.log(`${pieza.nombre} ${pieza.material} - stock: ${pieza.stock}`);
}

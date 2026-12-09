// Clases

class Pieza {
  constructor(nombre, coleccion, precio, stock, material) {
    this.nombre = nombre;
    this.coleccion = coleccion;
    this.precio = precio;
    this.stock = stock;
    this.material = material;
    this.descuento = 0;
  }

  // Acá vender resta una unidad del stock cuando la pieza entra al carrito solo si queda stock, para que nunca quede en negativo.
  vender() {
    if (this.stock > 0) {
      this.stock = this.stock - 1;
    }
  }

  // Acá devolver suma una unidad al stock si el usuario deshace, elimina o cancela.
  devolver() {
    this.stock = this.stock + 1;
  }

  // Acá aplicarDescuento baja el precio según el porcentaje que recibe, solo si es un valor entre 0 y 100, y guarda el porcentaje para mostrarlo en el menú.
  aplicarDescuento(porcentaje) {
    if (porcentaje > 0 && porcentaje <= 100) {
      this.precio = this.precio - (this.precio * porcentaje) / 100;
      this.descuento = porcentaje;
    }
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

// Acá le aplico un 10% de descuento por la promo de Navidad.
anilloNavidad.aplicarDescuento(10);

piezas.unshift(anilloNavidad);

// Modelos

// Acá armo la lista de modelos sin repetir: recorro las piezas y sumo cada nombre una sola vez.
const modelos = [];

for (const pieza of piezas) {
  if (!modelos.includes(pieza.nombre)) {
    modelos.push(pieza.nombre);
  }
}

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

// 4. Subtotal del carrito. Acá reduce suma el precio de todas las piezas del carrito, arrancando desde 0.
const calcularSubtotal = (carrito) =>
  carrito.reduce((acumulado, pieza) => acumulado + pieza.precio, 0);

// 5. Resumen de la compra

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

  // Acá elijo singular o plural según cuántas piezas lleva.
  let textoPiezas = "piezas";

  if (carrito.length === 1) {
    textoPiezas = "pieza";
  }

  alert(
    "Tu compra:\n" +
      listaPiezas +
      "\n" +
      "Llevás " +
      carrito.length +
      " " +
      textoPiezas +
      ".\n" +
      "Envío: " +
      textoEnvio +
      "\n" +
      "Total a pagar: $" +
      calcularTotalFinal(total, envio),
  );
}

// 6. Menú

function armarMenu(modelos) {
  // Las instrucciones van arriba para que se lean antes de la lista.
  let menu =
    "Escribí el número de la pieza que querés agregar. Después elegís el material.\n\n";
  menu =
    menu +
    "Otras opciones: 'buscar' (por nombre), 'presupuesto' (piezas hasta un monto), 'exclusivas' (las 3 de mayor precio), 'carrito' (ver lo que llevás), 'deshacer' (saca la última), 'eliminar' (elegís cuál sacar) o 'continuar' (terminar).\n\n";
  let numero = 1;

  for (const modelo of modelos) {
    // Acá find trae la primera pieza de ese modelo para mostrar su precio.
    const piezaDelModelo = piezas.find((pieza) => pieza.nombre === modelo);
    menu = menu + `${numero}. ${modelo} - $${piezaDelModelo.precio}`;

    // Acá, si la pieza tiene descuento, lo aviso al lado del precio.
    if (piezaDelModelo.descuento > 0) {
      menu = menu + ` (${piezaDelModelo.descuento}% OFF por Navidad)`;
    }

    menu = menu + "\n";
    numero = numero + 1;
  }

  return menu;
}

const textoMenu = armarMenu(modelos);

// 7. Lista de resultados de una búsqueda

function armarListaResultados(resultados) {
  // Acá map transforma cada pieza encontrada en una línea de texto. indexOf busca la posición del modelo para mostrar su número del menú.
  const lineas = resultados.map(
    (pieza) =>
      `${modelos.indexOf(pieza.nombre) + 1}. ${pieza.nombre} ${pieza.material} - $${pieza.precio}`,
  );

  return lineas.join("\n");
}

// Variables

let carrito = [];
let seleccion = "";
let compraCancelada = false;

// Bucles

// 1. Selección. Se repite el menú hasta que el usuario termine.

do {
  // Acá some revisa si queda al menos una pieza con stock en toda la tienda. Si no queda ninguna, se cierra la compra.
  if (!piezas.some((pieza) => pieza.stock > 0)) {
    alert("¡Nos quedamos sin stock! Vamos a cerrar tu compra.");
    break;
  }

  seleccion = pedirSeleccion(textoMenu);

  if (seleccion === "continuar") {
    break;
  }

  if (seleccion === "cancelar") {
    if (carrito.length === 0) {
      break;
    }

    // Acá elijo singular o plural según cuántas piezas hay en el carrito.
    let textoPiezas = "piezas";

    if (carrito.length === 1) {
      textoPiezas = "pieza";
    }

    const confirmaCancelacion = confirm(
      "Tenés " +
        carrito.length +
        " " +
        textoPiezas +
        " en tu carrito. ¿Seguro que querés cancelar tu compra?",
    );

    if (confirmaCancelacion) {
      compraCancelada = true;
      // Acá devuelvo al stock cada pieza que estaba en el carrito y después lo vacío.
      for (const pieza of carrito) {
        pieza.devolver();
      }
      carrito = [];
      break;
    }

    continue;
  }

  if (seleccion === "buscar") {
    const textoBuscado = pedirSeleccion(
      "Escribí el nombre de la pieza que buscás (por ejemplo: anillo).",
    );

    if (textoBuscado === "cancelar") {
      continue;
    }

    // Acá filter se queda con las piezas con stock cuyo nombre incluye lo que escribió el usuario.
    const encontradas = piezas.filter(
      (pieza) =>
        pieza.nombre.toLowerCase().includes(textoBuscado) && pieza.stock > 0,
    );
    console.log(`Resultados para "${textoBuscado}":`, encontradas);

    if (encontradas.length === 0) {
      alert(`No encontramos piezas con stock para "${textoBuscado}".`);
      continue;
    }

    alert(
      `Encontramos:\n${armarListaResultados(encontradas)}\n\nPara agregar una, escribí su número en el menú.`,
    );
    continue;
  }

  if (seleccion === "presupuesto") {
    const montoMaximo = parseInt(
      prompt(
        "¿Hasta cuánto querés gastar en una pieza? Escribí el monto sin puntos.",
      ),
    );

    // Acá, si no escribió un número mayor a 0 (o canceló), vuelve al menú.
    if (!(montoMaximo > 0)) {
      alert("Ese monto no es válido.");
      continue;
    }

    // Acá filter se queda con las piezas con stock que cuestan hasta ese monto.
    const dentroDelPresupuesto = piezas.filter(
      (pieza) => pieza.precio <= montoMaximo && pieza.stock > 0,
    );
    console.log(`Piezas hasta $${montoMaximo}:`, dentroDelPresupuesto);

    if (dentroDelPresupuesto.length === 0) {
      alert(`No hay piezas con stock hasta $${montoMaximo}.`);
      continue;
    }

    alert(
      `Piezas hasta $${montoMaximo}:\n${armarListaResultados(dentroDelPresupuesto)}\n\nPara agregar una, escribí su número en el menú.`,
    );
    continue;
  }

  if (seleccion === "exclusivas") {
    // Acá filter se queda con las piezas que tienen stock.
    const conStock = piezas.filter((pieza) => pieza.stock > 0);

    // Acá sort las ordena de mayor a menor precio y slice se queda con las 3 primeras.
    conStock.sort((a, b) => b.precio - a.precio);
    const exclusivas = conStock.slice(0, 3);
    console.log("Las 3 piezas de mayor precio:", exclusivas);

    alert(
      `Nuestras piezas más exclusivas:\n${armarListaResultados(exclusivas)}\n\nPara agregar una, escribí su número en el menú.`,
    );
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

    listaCarrito = listaCarrito + `\nSubtotal: $${calcularSubtotal(carrito)}`;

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
    piezaAEliminar.devolver();

    alert(`Eliminaste: ${piezaAEliminar.nombre} ${piezaAEliminar.material}`);
    continue;
  }

  // El -1 es para corregir la posición del array y que coincida con el índice.
  const posicion = parseInt(seleccion) - 1;

  // Acá puse que si la posición no existe en el catálogo (es negativa, se pasa del total de piezas o no es un número), la opción es inválida.
  if (!(posicion >= 0 && posicion < modelos.length)) {
    alert(
      "Opción inválida. Escribí un número del 1 al " +
        modelos.length +
        ', "buscar", "presupuesto", "exclusivas", "carrito", "deshacer", "eliminar" o "continuar".',
    );
    continue;
  }

  const modeloElegido = modelos[posicion];

  // Acá filter se queda solo con las versiones de ese modelo que tienen stock.
  const disponibles = piezas.filter(
    (pieza) => pieza.nombre === modeloElegido && pieza.stock > 0,
  );
  console.log(`Versiones con stock de ${modeloElegido}:`, disponibles);

  if (disponibles.length === 0) {
    alert(`No queda stock de: ${modeloElegido}`);
    continue;
  }

  let piezaElegida;

  // Acá, si queda un solo material disponible, se elige solo y no le pregunto al usuario.
  if (disponibles.length === 1) {
    piezaElegida = disponibles[0];
  } else {
    // Acá map transforma las piezas disponibles en una lista con solo sus materiales, y join los une en un texto.
    const materiales = disponibles.map((pieza) => pieza.material);

    const materialElegido = pedirSeleccion(
      `${modeloElegido}\nEscribí el material que querés: ${materiales.join(" o ")}`,
    );

    // Si cancela en este paso, vuelve al menú sin agregar nada.
    if (materialElegido === "cancelar") {
      continue;
    }

    // Acá find busca la versión exacta: el modelo elegido en el material que escribió el usuario.
    piezaElegida = disponibles.find(
      (pieza) => pieza.material.toLowerCase() === materialElegido,
    );

    if (piezaElegida === undefined) {
      alert("Ese material no está disponible. Volvés al menú.");
      continue;
    }
  }

  console.log("Pieza elegida:", piezaElegida);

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
} while (seleccion !== "continuar");

// Cierre del simulador

if (compraCancelada) {
  alert("Cancelaste tu compra. ¡Te esperamos pronto!");
} else if (carrito.length === 0) {
  alert("Tu carrito está vacío. ¡Te esperamos pronto!");
} else {
  const subtotal = calcularSubtotal(carrito);
  const envio = calcularEnvio(subtotal);
  mostrarResumen(carrito, subtotal, envio);

  // Registro interno
  console.log(
    "Compra finalizada. Piezas: " +
      carrito.length +
      " | Subtotal: $" +
      subtotal +
      " | Envío: $" +
      envio,
  );
}

// Verificación

// Acá muestro en consola cómo quedó el stock de cada pieza al terminar el simulador.
piezas.forEach((pieza) =>
  console.log(`${pieza.nombre} ${pieza.material} - stock: ${pieza.stock}`),
);

// Acá reduce calcula cuánto vale el stock que quedó: el precio por las unidades de cada pieza.
const valorStock = piezas.reduce(
  (acumulado, pieza) => acumulado + pieza.precio * pieza.stock,
  0,
);
console.log(`Valor del stock restante: $${valorStock}`);

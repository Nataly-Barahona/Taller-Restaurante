const prompt = require('prompt-sync')();
const menu = [
    {
        nombre: "Bandeja Paisa",
        precio: 25000,
        categoria: "fuerte",
        disponible: false
    },
        {
        nombre: "Ajiaco",
        precio: 26000,
        categoria: "Entrada",
        disponible: true
    },
        {
        nombre: "Tamal",
        precio: 15000,
        categoria: "Entrada",
        disponible: false
    },
        {
        nombre: "Postre de Tres Leches",
        precio: 5000,
        categoria: "Postre",
        disponible: true
    }
];
    function mostrarMenu(lista) {
    console.log("Bienvenido al menú:");
    lista.forEach(plato => {
        console.log(`${plato.nombre}: $${plato.precio}`);
    });
}
mostrarMenu(menu);
function Platosdisponibles(lista) {
    console.log("Platos disponibles:");
    lista.forEach(plato => {
        if (plato.disponible == true) {
            console.log(`${plato.nombre}: $${plato.precio}`);
        }
    });
}
Platosdisponibles(menu);
let pedido = [];

pedido.push(menu[1]); // porque 1 porque es la posicion del plato que esta disponible 
pedido.push(menu[3]); // es 3 porque se cuenta desde 0 osea bandeja = posicio 0

console.log(" Su pedido actual es:", pedido);

let platoEliminado = pedido.pop();

console.log(`Se ha eliminado del pedido: ${platoEliminado.nombre}`);//${platoEliminado.nombre} para no usar "+" para agregar elementos

console.log("El pedido final es: ", pedido);

function precioConIva(listapedido) {
    let subtotal = listapedido.reduce((total, plato) => total + plato.precio, 0);
  let impuesto = subtotal * 0.19;
return subtotal + impuesto;
}

console.log("su precio con IVA es: ", precioConIva(pedido));

/* =========================
   VARIABLES DEL CARRITO
========================= */

let carrito = [];



/* =========================
   ABRIR MENÚ MÓVIL
========================= */

function abrirMenu() {

    const menu = document.getElementById("menu");

    menu.classList.toggle("active");

}



/* =========================
   AGREGAR PRODUCTO
========================= */

function agregarCarrito(nombre, precio) {

    carrito.push({

        nombre: nombre,

        precio: precio

    });

    actualizarCarrito();

    alert("✅ " + nombre + " fue agregado al carrito.");

}



/* =========================
   ACTUALIZAR CARRITO
========================= */

function actualizarCarrito() {

    const contador = document.getElementById("contador");

    const items = document.getElementById("cart-items");

    const total = document.getElementById("cart-total");


    contador.textContent = carrito.length;


    items.innerHTML = "";


    let suma = 0;


    carrito.forEach(function(producto, index) {

        suma += producto.precio;


        const div = document.createElement("div");

        div.classList.add("cart-item");


        div.innerHTML = `

            <span>
                ${producto.nombre}
            </span>

            <strong>
                S/ ${producto.precio.toFixed(2)}
            </strong>

        `;


        items.appendChild(div);

    });


    total.textContent =
        "S/ " + suma.toFixed(2);

}



/* =========================
   MOSTRAR CARRITO
========================= */

function mostrarCarrito() {

    document.getElementById("cart-modal").style.display = "flex";

    actualizarCarrito();

}



/* =========================
   CERRAR CARRITO
========================= */

function cerrarCarrito() {

    document.getElementById("cart-modal").style.display = "none";

}



/* =========================
   COMPRAR POR WHATSAPP
========================= */

function comprarWhatsApp() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío.");

        return;

    }


    let mensaje =
        "Hola RENÖVA+ ";

    mensaje +=
        "Quiero realizar el siguiente pedido:%0A%0A";


    let total = 0;


    carrito.forEach(function(producto, index) {

        mensaje +=
            (index + 1) +
            ". " +
            producto.nombre +
            " - S/ " +
            producto.precio.toFixed(2) +
            "%0A";

        total += producto.precio;

    });


    mensaje +=
        "TOTAL: S/ " +
        total.toFixed(2);

    mensaje +=
        "Deseo el envio para:.";

    mensaje +=
        "📱 Mi número es: ";



    const url =
        "https://wa.me/51981340253?text=" +
        mensaje;


    window.open(url, "_blank");

}



/* =========================
   CERRAR CARRITO
   AL HACER CLICK AFUERA
========================= */

window.addEventListener("click", function(event) {

    const modal =
        document.getElementById("cart-modal");


    if (event.target === modal) {

        cerrarCarrito();

    }

});
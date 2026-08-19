let carrito = [];


// =========================
// AGREGAR PRODUCTO
// =========================

function agregar(nombre, precio) {

    const productoExistente =
        carrito.find(
            producto => producto.nombre === nombre
        );


    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({

            nombre: nombre,

            precio: precio,

            cantidad: 1

        });

    }


    actualizarCarrito();

    abrirCarrito();
}


// =========================
// CAMBIAR CANTIDAD
// =========================

function cambiarCantidad(nombre, cambio) {

    const producto =
        carrito.find(
            producto => producto.nombre === nombre
        );


    if (!producto) return;


    producto.cantidad += cambio;


    if (producto.cantidad <= 0) {

        carrito =
            carrito.filter(
                producto =>
                    producto.nombre !== nombre
            );

    }


    actualizarCarrito();
}


// =========================
// ACTUALIZAR CARRITO
// =========================

function actualizarCarrito() {

    const lista =
        document.getElementById(
            "lista-carrito"
        );

    const contador =
        document.getElementById(
            "contador"
        );

    const totalElemento =
        document.getElementById(
            "total"
        );


    lista.innerHTML = "";


    let total = 0;

    let cantidadTotal = 0;


    if (carrito.length === 0) {

        lista.innerHTML = `

            <div class="vacio">

                🛒

                <br><br>

                Tu carrito está vacío.

            </div>

        `;

    }


    carrito.forEach(producto => {

        const subtotal =
            producto.precio *
            producto.cantidad;


        total += subtotal;

        cantidadTotal +=
            producto.cantidad;


        const item =
            document.createElement("div");


        item.classList.add(
            "item-carrito"
        );


        item.innerHTML = `

            <div class="item-info">

                <h4>
                    ${producto.nombre}
                </h4>

                <strong>
                    $${subtotal.toLocaleString("es-AR")}
                </strong>

            </div>


            <small>

                $${producto.precio.toLocaleString("es-AR")}
                c/u

            </small>


            <div class="cantidad">

                <button
                    onclick="cambiarCantidad(
                        '${producto.nombre}',
                        -1
                    )"
                >
                    −
                </button>


                <span>
                    ${producto.cantidad}
                </span>


                <button
                    onclick="cambiarCantidad(
                        '${producto.nombre}',
                        1
                    )"
                >
                    +
                </button>

            </div>

        `;


        lista.appendChild(item);

    });


    contador.textContent =
        cantidadTotal;


    totalElemento.textContent =
        "$" +
        total.toLocaleString("es-AR");
}


// =========================
// ABRIR CARRITO
// =========================

function abrirCarrito() {

    document
        .getElementById("carrito")
        .classList.add("abierto");

}


// =========================
// CERRAR CARRITO
// =========================

function cerrarCarrito() {

    document
        .getElementById("carrito")
        .classList.remove("abierto");

}


// =========================
// CONFIRMAR PEDIDO
// =========================

function confirmarPedido() {

    // Comprobar carrito

    if (carrito.length === 0) {

        alert(
            "Primero agregá al menos un producto al carrito."
        );

        return;
    }


    // Obtener datos

    const nombre =
        document.getElementById(
            "nombre"
        ).value.trim();


    const apellido =
        document.getElementById(
            "apellido"
        ).value.trim();


    const curso =
        document.getElementById(
            "curso"
        ).value.trim();


    const metodoSeleccionado =
        document.querySelector(
            'input[name="pago"]:checked'
        );


    // Comprobar datos

    if (
        nombre === "" ||
        apellido === "" ||
        curso === ""
    ) {

        alert(
            "Completá tu nombre, apellido y curso."
        );

        return;
    }


    if (!metodoSeleccionado) {

        alert(
            "Seleccioná un método de pago."
        );

        return;
    }


    const metodo =
        metodoSeleccionado.value;


    // Calcular total

    let total = 0;


    carrito.forEach(producto => {

        total +=
            producto.precio *
            producto.cantidad;

    });


    // Crear lista del pedido

    let listaProductos = "";


    carrito.forEach(producto => {

        listaProductos +=
            `${producto.cantidad}x ${producto.nombre}<br>`;

    });


    // Crear resumen

    const resumen = `

        <strong>
            Cliente:
        </strong>

        ${nombre} ${apellido}

        <br>

        <strong>
            Curso:
        </strong>

        ${curso}

        <br>

        <strong>
            Método de pago:
        </strong>

        ${metodo}

        <br><br>

        <strong>
            Productos:
        </strong>

        <br>

        ${listaProductos}

        <br>

        <strong>
            Total: $${total.toLocaleString("es-AR")}
        </strong>

    `;


    document.getElementById(
        "resumen-pedido"
    ).innerHTML = resumen;


    // Mostrar confirmación

    document
        .getElementById(
            "mensaje-confirmacion"
        )
        .classList.add("mostrar");


    // Limpiar carrito

    carrito = [];

    actualizarCarrito();

}


// =========================
// CERRAR CONFIRMACIÓN
// =========================

function cerrarConfirmacion() {

    document
        .getElementById(
            "mensaje-confirmacion"
        )
        .classList.remove("mostrar");

    cerrarCarrito();

}
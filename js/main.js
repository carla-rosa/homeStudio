// PRODUCTOS
const productos = [
    // Decoracion
    {
        id: "florero-arak",
        titulo: "Florero Arak",
        imagen: "./imagenes/deco/florero-arak.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 15000
    },
    {
        id: "florero-fara",
        titulo: "Florero Fara",
        imagen: "./imagenes/deco/florero-fara.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 18000
    },
    {
        id: "florero-milano",
        titulo: "Florero Milano",
        imagen: "./imagenes/deco/florero-milano.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 20000
    },
    {
        id: "florero-tera",
        titulo: "Florero Tera",
        imagen: "./imagenes/deco/florero-tera.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 21000
    },
    {
        id: "jarron-hima",
        titulo: "Jarron Hima",
        imagen: "./imagenes/deco/jarron-hima.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 18000
    },
    {
        id: "lampara-glow",
        titulo: "Lámpara Glow",
        imagen: "./imagenes/deco/lampara-glow.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 33000
    },
    {
        id: "reloj-arena",
        titulo: "Reloj Arena",
        imagen: "./imagenes/deco/reloj-arena.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 12000
    },
    {
        id: "vela",
        titulo: "Vela",
        imagen: "./imagenes/deco/vela.jpg",
        categoria: {
            nombre: "Deco",
            id: "deco"
        },
        precio: 10000
    },

    // Bazar
    {
        id: "colador",
        titulo: "Colador",
        imagen: "./imagenes/bazar/colador.jpg",
        categoria: {
            nombre: "Bazar",
            id: "bazar"
        },
        precio: 8000
    },
    {
        id: "copa-fera",
        titulo: "Copa Fera",
        imagen: "./imagenes/bazar/copa-fera.jpg",
        categoria: {
            nombre: "Bazar",
            id: "bazar"
        },
        precio: 5000
    },
    {
        id: "platos-yure",
        titulo: "Platos Yure",
        imagen: "./imagenes/bazar/platos-yure.jpg",
        categoria: {
            nombre: "Bazar",
            id: "bazar"
        },
        precio: 15000
    },
    {
        id: "tabla-madera",
        titulo: "Tabla Madera",
        imagen: "./imagenes/bazar/tabla-madera.jpg",
        categoria: {
            nombre: "Bazar",
            id: "bazar"
        },
        precio: 16000
    },
    {
        id: "vaso-whisky",
        titulo: "Vaso Whisky",
        imagen: "./imagenes/bazar/vaso-whisky.jpg",
        categoria: {
            nombre: "Bazar",
            id: "bazar"
        },
        precio: 5000
    },

    // Office
    {
        id: "anotador-a4",
        titulo: "Anotador A4",
        imagen: "./imagenes/office/anotador-a4.jpg",
        categoria: {
            nombre: "Office",
            id: "office"
        },
        precio: 6000
    },
    {
        id: "anotador-a5",
        titulo: "Anotador A5",
        imagen: "./imagenes/office/anotador-a5.jpg",
        categoria: {
            nombre: "Office",
            id: "office"
        },
        precio: 4000
    },
    {
        id: "bandeja-grips",
        titulo: "Bandeja Grips",
        imagen: "./imagenes/office/bandeja-grips.jpg",
        categoria: {
            nombre: "Office",
            id: "office"
        },
        precio: 8000
    },
    {
        id: "cuaderno",
        titulo: "Cuaderno",
        imagen: "./imagenes/office/cuaderno.jpg",
        categoria: {
            nombre: "Office",
            id: "office"
        },
        precio: 10000
    },
    {
        id: "journals",
        titulo: "Journals",
        imagen: "./imagenes/office/journals.jpg",
        categoria: {
            nombre: "Office",
            id: "office"
        },
        precio: 11000
    },

];

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
        <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
                    <div class="producto-detalles">
                        <h3 class="producto-titulo">${producto.titulo}</h3>
                        <p class="producto-precio">$${producto.precio}</p>
                        <button class="producto-agregar" id="${producto.id}">Agregar</button>
                    </div>
        `;
        contenedorProductos.append(div);

    })

    actualizarBotonesAgregar();
}

cargarProductos(productos);

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategorias.forEach(boton => boton.classList.remove("active"));

        e.currentTarget.classList.add("active");


        if (e.currentTarget.id != "todos") {

            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;

            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los Productos";
            cargarProductos(productos);
        }


    })
});

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");
    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);

    });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");


if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];

}


function agregarAlCarrito(e) {

    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);


    if (productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));

}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
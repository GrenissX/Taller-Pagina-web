const productos = [
  {
    id: 1,
    nombre: "Procesador Intel Core i9-13900K",
    precio: 580.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_816702-MLA93216182285_092025-O.webp"
  },
  {
    id: 2,
    nombre: "Tarjeta Gráfica NVIDIA RTX 4070 Ti",
    precio: 899.00,
    imagen: "https://m.media-amazon.com/images/I/81MOy4AJsSL._AC_SL500_.jpg"
  },
  {
    id: 3,
    nombre: "Memoria RAM Corsair Vengeance 32GB (2x16)",
    precio: 150.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_722802-MLA95632240252_102025-O.webp"
  },
  {
    id: 4,
    nombre: "Disco SSD Samsung 980 PRO 1TB NVMe",
    precio: 110.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_917684-CBT89649572537_082025-O.webp"
  },
  {
    id: 5,
    nombre: "Fuente de Poder EVGA 850W 80+ Gold",
    precio: 135.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_665951-MCO93451412393_092025-O.webp"
  },
  {
    id: 6,
    nombre: "Placa Madre ASUS ROG STRIX Z790-F",
    precio: 410.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_2X_967093-MCO89235002355_082025-T.webp"
  },
  {
    id: 7,
    nombre: "Refrigeración Líquida NZXT Kraken Elite 360",
    precio: 270.00,
    imagen: "https://http2.mlstatic.com/D_NQ_NP_636225-MLA95582186053_102025-O.webp"
  },
  {
    id: 8,
    nombre: "Gabinete Lian Li O11 Dynamic EVO",
    precio: 180.00,
    imagen: "https://clonesyperifericos.com/wp-content/uploads/Chasis-Lian-Li-O11-Dynamic-EVO-XL-White.jpg"
  },
  {
    id: 9,
    nombre: "Mouse Logitech G Pro X Superlight",
    precio: 120.00,
    imagen: "https://carulla.vtexassets.com/arquivos/ids/15904357/mouse-gamer-inalambrico-logitech-g-pro-x-superlight-hero-25k-negro.jpg?v=638524417186070000"
  },
  {
    id: 10,
    nombre: "Teclado Mecánico Razer Huntsman V2",
    precio: 170.00,
    imagen: "https://http2.mlstatic.com/D_Q_NP_975783-MLA95655565711_102025-O.webp"
  }
];

const carrito = [];

const contenedorProductos = document.getElementById("productos");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total");

function mostrarProductos() {
  productos.forEach(prod => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>Precio: $${prod.precio.toFixed(2)}</p>
      <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
    `;
    contenedorProductos.appendChild(div);
  });
}

function agregarAlCarrito(id) {
  const productoExistente = carrito.find(p => p.id === id);
  if (productoExistente) {
    productoExistente.cantidad++;
  } else {
    const producto = productos.find(p => p.id === id);
    carrito.push({ ...producto, cantidad: 1 });
  }
  actualizarCarrito();
}

function disminuirCantidad(id) {
  const producto = carrito.find(p => p.id === id);
  if (producto) {
    producto.cantidad--;
    if (producto.cantidad <= 0) {
      const index = carrito.indexOf(producto);
      carrito.splice(index, 1);
    }
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;
  let totalItems = 0;

  carrito.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nombre} 
      <div class="cantidad-controles">
        <button class="boton-cantidad" onclick="disminuirCantidad(${item.id})">−</button>
        <span>${item.cantidad}</span>
        <button class="boton-cantidad" onclick="agregarAlCarrito(${item.id})">+</button>
      </div>
      <strong>$${(item.precio * item.cantidad).toFixed(2)}</strong>
    `;
    listaCarrito.appendChild(li);
    total += item.precio * item.cantidad;
    totalItems += item.cantidad;
  });

  totalCarrito.textContent = total.toFixed(2);
  actualizarTituloCarrito(totalItems);
}

function actualizarTituloCarrito(cantidad) {
  const titulo = document.querySelector(".carrito h2");
  titulo.textContent = `🧾 Carrito de Compras (${cantidad})`;
}

function vaciarCarrito() {
  if (carrito.length === 0) {
    alert("El carrito ya está vacío.");
    return;
  }

  if (confirm("¿Estás seguro de que quieres vaciar el carrito?")) {
    carrito.length = 0;
    actualizarCarrito();

    const mensaje = document.createElement("p");
    mensaje.textContent = "🧹 El carrito fue vaciado correctamente.";
    mensaje.classList.add("mensaje");
    document.querySelector(".carrito").appendChild(mensaje);

    setTimeout(() => mensaje.remove(), 3000);
  }
}

function finalizarCompra() {
  if (carrito.length === 0) {
    alert("🛒 Tu carrito está vacío. Agrega productos antes de finalizar la compra.");
    return;
  }

  alert("💻 ¡Gracias por tu compra en PCMaster Store! Tus componentes llegarán pronto 🖥️");
  carrito.length = 0;
  actualizarCarrito();
}

const botonFinalizar = document.createElement("button");
botonFinalizar.textContent = "✅ Finalizar Compra";
botonFinalizar.style.backgroundColor = "#007bff";
botonFinalizar.style.marginTop = "10px";
botonFinalizar.style.color = "white";
botonFinalizar.style.padding = "8px";
botonFinalizar.style.borderRadius = "4px";
botonFinalizar.style.border = "none";
botonFinalizar.onclick = finalizarCompra;

document.querySelector(".carrito").appendChild(botonFinalizar);

mostrarProductos();
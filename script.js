  const btnMenu = document.getElementById('btn-menu');
  const menuNav = document.getElementById('menu-nav');

  btnMenu.addEventListener('click', () => {
    menuNav.classList.toggle('activo');
  });

  // Cierra el menú automáticamente al hacer clic en cualquier enlace
  document.querySelectorAll('.navegacion a').forEach(enlace => {
    enlace.addEventListener('click', () => {
      menuNav.classList.remove('activo');
    });
  });

 document.addEventListener("DOMContentLoaded", () => {
  const pasos = [
    document.getElementById("paso-1"),
    document.getElementById("paso-2"),
    document.getElementById("paso-3"),
    document.getElementById("paso-4")
  ];

  const tabs = [
    document.getElementById("tab-1"),
    document.getElementById("tab-2"),
    document.getElementById("tab-3")
  ];

  // Cambia el paso visible y alterna automáticamente los íconos PNG blancos/lilas
  function mostrarPaso(numeroPaso) {
    pasos.forEach((paso, index) => {
      paso.classList.toggle("activo", index === numeroPaso - 1);
    });

    const tabActiva = numeroPaso === 4 ? 2 : numeroPaso - 1;
    tabs.forEach((tab, index) => {
      tab.classList.toggle("activo", index === tabActiva);
    });
  }

  // Contador de tickets (+ y -)
  const inputCantidad = document.getElementById("input-cantidad");
  document.getElementById("btn-sumar").addEventListener("click", () => {
    let valor = parseInt(inputCantidad.value, 10);
    inputCantidad.value = valor + 1;
  });

  document.getElementById("btn-restar").addEventListener("click", () => {
    let valor = parseInt(inputCantidad.value, 10);
    if (valor > 1) {
      inputCantidad.value = valor - 1;
    }
  });

  // Navegación Paso 1 -> Paso 2
  document.getElementById("ir-paso-2").addEventListener("click", () => {
    const nombre = document.getElementById("input-nombre").value.trim();
    const correo = document.getElementById("input-correo").value.trim();

    if (!nombre || !correo) {
      alert("Por favor, completá tu nombre y correo electrónico para continuar.");
      return;
    }
    mostrarPaso(2);
  });

  // Navegación Paso 2 -> Paso 1
  document.getElementById("volver-paso-1").addEventListener("click", () => {
    mostrarPaso(1);
  });

  // Navegación Paso 2 -> Paso 3
  document.getElementById("ir-paso-3").addEventListener("click", () => {
    const nombre = document.getElementById("input-nombre").value.trim() || "Gabriel Arroyo";
    const correo = document.getElementById("input-correo").value.trim() || "jgabriel130202@gmail.com";
    const cantidad = parseInt(inputCantidad.value, 10);
    const fechaRaw = document.getElementById("input-fecha").value;

    let fechaFormateada = "05/12/26";
    if (fechaRaw) {
      const partes = fechaRaw.split("-");
      fechaFormateada = `${partes}/${partes}/${partes.slice(-2)}`;
    }

    document.getElementById("resumen-nombre").textContent = nombre;
    document.getElementById("resumen-correo").textContent = correo;
    document.getElementById("resumen-cantidad").textContent = `${cantidad} ${cantidad === 1 ? "Ticket" : "Tickets"}`;
    document.getElementById("resumen-fecha").textContent = fechaFormateada;

    document.getElementById("final-fecha").textContent = fechaFormateada;
    document.getElementById("final-id").textContent = Math.floor(10000000 + Math.random() * 90000000);

    mostrarPaso(3);
  });

  // Navegación Paso 3 -> Paso 4
  document.getElementById("btn-confirmar-compra").addEventListener("click", () => {
    const checkDatos = document.getElementById("check-datos");
    if (!checkDatos.checked) {
      alert("Por favor, marcá la casilla de 'Confirmación de datos' antes de comprar.");
      return;
    }
    mostrarPaso(4);
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const botonesDetalles = document.querySelectorAll(".btn-ver-detalles");
  
  botonesDetalles.forEach(boton => {
    boton.addEventListener("click", () => {
      boton.classList.toggle("abierto");
      const listaDetalles = boton.nextElementSibling;
      if (listaDetalles) {
        listaDetalles.classList.toggle("abierto");
      }
    });
  });
});

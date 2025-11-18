/* ===============================
   Moon Eventos - Script Principal
   =============================== */

// Esperar a que el DOM cargue
document.addEventListener("DOMContentLoaded", () => {

  // --- FORMULARIO DE RESERVA ---
  const form = document.querySelector("#modalReserva form");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evita que se recargue la página

    // Obtener valores
    const nombre = document.querySelector("#nombre").value.trim();
    const correo = document.querySelector("#correo").value.trim();
    const mensaje = document.querySelector("#mensaje").value.trim();

    if (!nombre || !correo) {
      alert("Por favor completá todos los campos obligatorios.");
      return;
    }

    // Mensaje de confirmación
    alert(`¡Gracias, ${nombre}! Tu solicitud de reserva fue enviada correctamente.`);

    // Cerrar modal automáticamente
    const modal = bootstrap.Modal.getInstance(document.getElementById('modalReserva'));
    modal.hide();

    // Limpiar formulario
    form.reset();
  });

  // --- EFECTO AUTOMÁTICO DEL CARRUSEL ---
  const carousel = document.querySelector("#carouselMoon");
  if (carousel) {
    const bsCarousel = new bootstrap.Carousel(carousel, {
      interval: 4000, // cambia cada 4 segundos
      ride: "carousel"
    });
  }

  // --- SCROLL SUAVE AL HACER CLICK EN MENÚ ---
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.startsWith("#")) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
/* ===============================
   Moon Eventos - Observaciones
   =============================== */

document.addEventListener("DOMContentLoaded", () => {

  const btnBuscar = document.getElementById("btnBuscar");
  const resultado = document.getElementById("resultado");

  // Buscar observaciones según código
  btnBuscar.addEventListener("click", () => {
    const codigo = document.getElementById("codigoCliente").value.trim();

    if (codigo === "") {
      resultado.innerHTML = `<div class="alert alert-warning mt-3">Por favor, ingresá un código válido.</div>`;
      return;
    }

    // Ejemplo de resultados simulados (luego podés conectar a base de datos si querés)
    if (codigo === "1234") {
      resultado.innerHTML = `
        <div class="alert alert-success mt-3">
          <strong>Estado:</strong> Confirmado.<br>
          <strong>Fecha:</strong> 30 de agosto<br>
          <strong>Observaciones:</strong> Decoración finalizada. DJ confirmado.
        </div>
      `;
    } else {
      resultado.innerHTML = `<div class="alert alert-danger mt-3">No se encontraron datos para el código ingresado.</div>`;
    }
  });

  // --- Formulario de contacto ---
  const form = document.getElementById("formContacto");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    alert(`Gracias ${nombre}, tu mensaje fue enviado correctamente.`);

    form.reset();
  });

});
/* ===============================
   Moon Eventos - Página Eventos
   =============================== */

document.addEventListener("DOMContentLoaded", () => {

  const btnSociales = document.getElementById("btnSociales");
  const btnCorporativos = document.getElementById("btnCorporativos");

  btnSociales.addEventListener("click", () => {
    alert("Mostrando eventos sociales: bodas, cumpleaños, aniversarios...");
  });

  btnCorporativos.addEventListener("click", () => {
    alert("Mostrando eventos corporativos: conferencias, lanzamientos, reuniones empresariales...");
  });

});
/* ===============================
   Moon Eventos - Página Contacto
   =============================== */

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("formContacto");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !correo || !mensaje) {
      alert("Por favor completá todos los campos antes de enviar.");
      return;
    }

    alert(`¡Gracias ${nombre}! Tu mensaje fue enviado con éxito. Te contactaremos pronto.`);
    form.reset();
  });

});

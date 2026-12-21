const form = document.getElementById('formTorneo');
const lista = document.getElementById('listaTorneos');

// Cargamos 2 torneos de ejemplo por defecto
let torneos = [
  {
    titulo: "The Last of Us Solidario",
    juego: "The Last of Us",
    plataforma: "PC",
    fecha: "2025-11-20",
    cupos: 16,
    objetivo: "Recaudar juguetes",
    premio: "Camisetas",
    reglamento: "https://example.com/reglamento.pdf",
    stream: "https://twitch.tv/fifa"
  },
  {
    titulo: "Minecraft por la Sonrisa",
    juego: "Minecraft",
    plataforma: "PC/Consola",
    fecha: "2025-12-05",
    cupos: 20,
    objetivo: "Recaudar alimentos",
    premio: "Llaveros",
    reglamento: "https://example.com/reglamento.pdf",
    stream: "https://youtube.com/minecraft"
  }
];

// Mostrar torneos iniciales al cargar la página
mostrarTorneos();

// Agregar torneo nuevo
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const torneo = {
    titulo: document.getElementById('titulo').value,
    juego: document.getElementById('juego').value,
    plataforma: document.getElementById('plataforma').value,
    fecha: document.getElementById('fecha').value,
    cupos: document.getElementById('cupos').value,
    objetivo: document.getElementById('objetivo').value
  };

  torneos.push(torneo);
  form.reset();
  mostrarTorneos();
});

function mostrarTorneos() {
  lista.innerHTML = "";
  torneos.forEach((t, index) => {
    const div = document.createElement('div');
    div.className = 'torneo';
    div.innerHTML = `
      <h3>${t.titulo}</h3>
      <p><strong>Juego:</strong> ${t.juego}</p>
      <p><strong>Plataforma:</strong> ${t.plataforma}</p>
      <p><strong>Fecha:</strong> ${t.fecha}</p>
      <p><strong>Cupos:</strong> ${t.cupos}</p>
      <p><strong>Objetivo:</strong> ${t.objetivo}</p>
      ${t.premio ? `<p><strong>Premio:</strong> ${t.premio}</p>` : ""}
      ${t.reglamento ? `<p><strong>Reglamento:</strong> <a href="${t.reglamento}" target="_blank">PDF</a></p>` : ""}
      ${t.stream ? `<p><strong>Stream:</strong> <a href="${t.stream}" target="_blank">Ver</a></p>` : ""}
      <div class="acciones">
        <button class="btn-editar" onclick="editarTorneo(${index})">Editar</button>
        <button class="btn-borrar" onclick="borrarTorneo(${index})">Eliminar</button>
      </div>
    `;
    lista.appendChild(div);
  });
}

function borrarTorneo(index) {
  torneos.splice(index, 1);
  mostrarTorneos();
}

function editarTorneo(index) {
  const t = torneos[index];

  const nuevoTitulo = prompt("Nuevo título:", t.titulo);
  if (nuevoTitulo !== null) t.titulo = nuevoTitulo;

  const nuevoPremio = prompt("Premios simbólicos:", t.premio || "");
  if (nuevoPremio !== null) t.premio = nuevoPremio;

  const nuevoReglamento = prompt("Enlace al reglamento PDF:", t.reglamento || "");
  if (nuevoReglamento !== null) t.reglamento = nuevoReglamento;

  const nuevoStream = prompt("Link al stream:", t.stream || "");
  if (nuevoStream !== null) t.stream = nuevoStream;

  mostrarTorneos();
}
// Leer el parámetro "user" de la URL
const params = new URLSearchParams(window.location.search);
const user = params.get('user');

if (user) {
    const h1Bienvenida = document.getElementById('bienvenida');
    h1Bienvenida.textContent = `Bienvenido/a, ${user}`;
}

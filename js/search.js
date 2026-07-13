// ==========================================================
//  search.js
//  Barra de búsqueda del sitio. Lee el título y las palabras
//  clave de cada página para buscar dentro del sitio.
// ==========================================================

// Arreglo donde se guarda la información de cada página
let paginas = [];

// Lista de archivos HTML que se van a leer para la búsqueda
const Archivos = [
  "index.html",
  "pages/medicos.html",
  "pages/agendar.html",
  "pages/historial.html",
  "pages/contacto.html",
  "pages/login.html"
];

// Función asíncrona que lee los archivos HTML
async function leerArchivos() {

  // Recorre todos los archivos de la lista
  for (let i = 0; i < Archivos.length; i++) {

    // Obtiene el contenido del archivo HTML
    let response = await fetch(Archivos[i]);

    // Convierte el contenido a texto
    let htmlText = await response.text();

    // Crea un parser para poder leer el HTML
    let parser = new DOMParser();

    // Convierte el texto en un documento HTML
    let doc = parser.parseFromString(htmlText, "text/html");

    // Obtiene el título de la página
    let titulo = doc.querySelector("title").innerText;

    // Obtiene las palabras clave del meta keywords (si no hay, queda vacío)
    let palabras = doc.querySelector('meta[name="keywords"]')?.content || "";

    // Guarda en el arreglo: archivo, título y palabras clave
    paginas[i] = [Archivos[i], titulo, palabras];
  }
}

// Solo activa la búsqueda si la página tiene la barra de búsqueda
if (document.getElementById("searchBar")) {

  // Lee los archivos al cargar
  leerArchivos();

  // Detecta cuando el usuario escribe en la barra de búsqueda
  document.getElementById("searchBar").addEventListener("keyup", function () {

    // Obtiene el texto escrito y lo pasa a minúsculas
    let query = this.value.toLowerCase();

    // Filtra las páginas que coincidan con el título o las palabras clave
    let results = paginas.filter(p =>
      p[1].toLowerCase().includes(query) || p[2].toLowerCase().includes(query)
    );

    // Crea los enlaces con los resultados encontrados
    let output = results.map(r => `<a href="${r[0]}">${r[1]}</a>`).join("<br>");

    // Muestra los resultados (o un mensaje si no hay)
    document.getElementById("searchResults").innerHTML = output || "No se encontraron resultados.";
  });
}

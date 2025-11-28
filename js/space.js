const input = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");
const contenedor = document.getElementById("contenedor");

btnBuscar.addEventListener("click", () => {
    const texto = input.value.trim();
    if (!texto){
        return; 
    }
    buscarGalaxias(texto);
});

async function buscarGalaxias(texto) {
    contenedor.innerHTML = "";
    try {
        const res = await fetch(`https://images-api.nasa.gov/search?q=${texto}`);
        const data = await res.json();

        const lista = data.collection?.items || [];

        if (lista.length === 0) {
            contenedor.innerHTML = "<p class='text-center mt-3'>No se encontraron resultados.</p>";
            return;
        }

        mostrarTarjetas(lista);
    } catch (error) {
        console.error(error);
        contenedor.innerHTML = "<p class='text-center mt-3'>Error al buscar galaxias.</p>";
    }
}

function mostrarTarjetas(lista) {
    contenedor.innerHTML = "";

    const row = document.createElement("div");
    row.className = "row";

    lista.forEach(elemento => {
        const [data] = elemento.data;
        const [link] = elemento.links || [];

        if (!link || !data) return;

        const {title, description, date_created} = data;
        const image = link.href;

        const col = document.createElement("div");
        col.className = "col-12 col-md-4 col-lg-3 mb-4";

        col.innerHTML = `
            <div class="card h-100 shadow-sm" style="width: 18rem;">
                <img src="${image}" class="card-img-top" alt="${title}">
                <div class="card-body">
                    <h5 class="card-title">${title}</h5>
                    <p class="card-text" style="max-height: 100px; overflow-y: auto;" >${description || "Sin descripción"}</p>
                    <p class="text-muted"><small>${new Date(date_created).toLocaleDateString()}</small></p>
                </div>
            </div>
        `;

        row.appendChild(col);
    });
    contenedor.appendChild(row);
}
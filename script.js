const contenedor = document.getElementById("pokemon-container");
const buscador = document.getElementById("buscar");

let pokemones = [];

const colores = {
    fire: "#f08030",
    water: "#6890f0",
    grass: "#78c850",
    electric: "#f8d030",
    psychic: "#f85888",
    ice: "#98d8d8",
    dragon: "#7038f8",
    dark: "#705848",
    fairy: "#ee99ac",
    normal: "#a8a878",
    fighting: "#c03028",
    flying: "#a890f0",
    poison: "#a040a0",
    ground: "#e0c068",
    rock: "#b8a038",
    bug: "#a8b820",
    ghost: "#705898",
    steel: "#b8b8d0"
};

function mostrarPokemones(lista) {
    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML =
            "<p class='cargando'>No se encontraron Pokémon.</p>";
        return;
    }

    lista.forEach(pokemon => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("pokemon");

        const tipoPrincipal = pokemon.types[0].type.name;
        const color = colores[tipoPrincipal] || "#555";

        tarjeta.style.borderColor = color;

        const imagen = pokemon.sprites.other["official-artwork"].front_default
            || pokemon.sprites.front_default;

        tarjeta.innerHTML = `
            <p class="numero">N.º ${pokemon.id}</p>

            <img src="${imagen}" alt="${pokemon.name}">

            <h2>${pokemon.name}</h2>

            <div class="tipos">
                ${pokemon.types.map(tipo => `
                    <span class="tipo"
                    style="background: ${colores[tipo.type.name] || '#555'}">
                        ${tipo.type.name}
                    </span>
                `).join("")}
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}

fetch("https://pokeapi.co/api/v2/pokemon?limit=30")
    .then(respuesta => {
        if (!respuesta.ok) {
            throw new Error("Error al conectar con la API");
        }

        return respuesta.json();
    })
    .then(datos => {
        const pedidos = datos.results.map(pokemon =>
            fetch(pokemon.url).then(respuesta => respuesta.json())
        );

        return Promise.all(pedidos);
    })
    .then(datos => {
        pokemones = datos.sort((a, b) => a.id - b.id);
        mostrarPokemones(pokemones);
    })
    .catch(error => {
        contenedor.innerHTML =
            "<p class='cargando'>No se pudieron cargar los Pokémon.</p>";

        console.log(error);
    });

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const resultado = pokemones.filter(pokemon =>
        pokemon.name.toLowerCase().includes(texto) ||
        String(pokemon.id).includes(texto)
    );

    mostrarPokemones(resultado);
});

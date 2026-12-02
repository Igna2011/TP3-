const contenedor = document.getElementById("pokemon-container");

fetch("https://pokeapi.co/api/v2/pokemon?limit=10")
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.results.forEach(pokemon => {
            fetch(pokemon.url)
                .then(respuesta => respuesta.json())
                .then(info => {
                    const tarjeta = document.createElement("div");
                    tarjeta.classList.add("pokemon");

                    tarjeta.innerHTML = `
                        <img src="${info.sprites.front_default}" alt="${info.name}">
                        <h2>${info.name}</h2>
                        <p>Número: ${info.id}</p>
                        <p>Tipo: ${info.types.map(tipo => tipo.type.name).join(", ")}</p>
                    `;

                    contenedor.appendChild(tarjeta);
                });
        });
    })
    .catch(error => {
        contenedor.innerHTML = "<p>No se pudieron cargar los Pokémon.</p>";
        console.log(error);
    });

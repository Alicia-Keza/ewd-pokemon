const container = document.getElementById("pokemon-container");
const details = document.getElementById("details-container");

// INDEX 
async function getPokemon() {
    const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=50"
    );

    const data = await response.json();

    for (let pokemon of data.results) {
        const res = await fetch(pokemon.url);
        const poke = await res.json();

        container.innerHTML += `
            <div class="card">
                <img src="${poke.sprites.front_default}">
                <h3>${poke.name}</h3>

                <a href="details.html?id=${poke.id}">
                    <button>View Details</button>
                </a>
            </div>
        `;
    }
}

if (container) {
    getPokemon();
}

// DETAILS 
async function getDetails() {
    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
    );

    const pokemon = await response.json();

    details.innerHTML = `
        <div class="details-card">
            <h1>${pokemon.name}</h1>

            <img src="${pokemon.sprites.front_default}">

            <p><strong>ID:</strong> ${pokemon.id}</p>
            <p><strong>Height:</strong> ${pokemon.height}</p>
            <p><strong>Weight:</strong> ${pokemon.weight}</p>

            <a href="index.html">
                <button>Back</button>
            </a>
        </div>
    `;
}

if (details) {
    getDetails();
}
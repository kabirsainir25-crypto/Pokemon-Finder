let shinyMode = false;

// Auto-suggestions
document.getElementById("pokemonName").addEventListener("input", async function () {
    const name = this.value.toLowerCase();
    if (name.length < 2) return;

    const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1000");
    const data = await res.json();

    const matches = data.results
        .filter(p => p.name.startsWith(name))
        .slice(0, 5);

    const box = document.getElementById("suggestions");
    box.innerHTML = "";

    matches.forEach(m => {
        const div = document.createElement("div");
        div.textContent = m.name;
        div.onclick = () => {
            document.getElementById("pokemonName").value = m.name;
            box.innerHTML = "";
        };
        box.appendChild(div);
    });
});

async function fetchData() {
    const name = document.getElementById("pokemonName").value.toLowerCase();
    const error = document.getElementById("error");
    const loader = document.getElementById("loader");

    error.textContent = "";
    loader.style.display = "block";

    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

        if (!response.ok) throw new Error("Pokémon not found");

        const data = await response.json();
        loader.style.display = "none";

        // Images
        const img = document.getElementById("pokemonImage");
        const shiny = document.getElementById("pokemonShiny");

        img.src = data.sprites.front_default;
        shiny.src = data.sprites.front_shiny;

        img.style.display = "block";
        shiny.style.display = "none";

        document.getElementById("shinyBtn").style.display = "inline-block";

        // Info + Emoji
        document.getElementById("pokeName").textContent = data.name.toUpperCase();

        document.getElementById("pokeType").textContent =
            "Type: " + data.types
                .map(t => `${t.type.name} ${typeEmoji(t.type.name)}`)
                .join(", ");

        document.getElementById("pokeHeight").textContent = "Height: " + data.height;
        document.getElementById("pokeWeight").textContent = "Weight: " + data.weight;

        // Stats
        const statsList = document.getElementById("statsList");
        statsList.innerHTML = "";
        data.stats.forEach(s => {
            const li = document.createElement("li");
            li.textContent = `${s.stat.name}: ${s.base_stat}`;
            statsList.appendChild(li);
        });

        // Reset shiny mode
        shinyMode = false;
        document.getElementById("shinyBtn").textContent = "Show Shiny";

        document.getElementById("pokemonInfo").style.display = "block";

    } catch (err) {
        loader.style.display = "none";
        error.textContent = "Pokémon not found!";
    }
}

function toggleShiny() {
    shinyMode = !shinyMode;

    const normal = document.getElementById("pokemonImage");
    const shiny = document.getElementById("pokemonShiny");

    if (shinyMode) {
        normal.style.display = "none";
        shiny.style.display = "block";
        document.getElementById("shinyBtn").textContent = "Show Normal";
    } else {
        shiny.style.display = "none";
        normal.style.display = "block";
        document.getElementById("shinyBtn").textContent = "Show Shiny";
    }
}

// Emoji by type
function typeEmoji(type) {
    const emojis = {
        fire: "🔥",
        water: "💧",
        grass: "🍃",
        electric: "⚡",
        psychic: "🔮",
        ice: "❄️",
        dragon: "🐉",
        dark: "🌑",
        fairy: "✨",
        normal: "⚪",
        fighting: "🥊",
        flying: "🕊️",
        poison: "☠️",
        ground: "🌍",
        rock: "🪨",
        bug: "🐛",
        ghost: "👻",
        steel: "🔩"
    };
    return emojis[type] || "❓";
}

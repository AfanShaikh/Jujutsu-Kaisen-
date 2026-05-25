const apiURL = "https://api-backend-1dcn.onrender.com/characters";

const container = document.getElementById("charactersContainer");
const loading = document.getElementById("loading");
const searchInput = document.getElementById("searchInput");

let allCharacters = [];

async function fetchCharacters() {

  try {

    const response = await fetch(apiURL);
    const data = await response.json();

    // API structure support
    allCharacters = data.characters || data;

    displayCharacters(allCharacters);

    loading.style.display = "none";

  } catch (error) {

    loading.innerHTML = "Failed to load data";

    console.log(error);
  }
}

function displayCharacters(characters) {

  container.innerHTML = "";

  characters.forEach(character => {

    const card = document.createElement("div");

    card.classList.add("card");

    card.innerHTML = `
      <img src="${character.image}" alt="${character.name}">

      <div class="card-content">

        <h2>${character.name}</h2>

        <div class="info">
          <strong>Japanese:</strong>
          ${character.japanese_name || "N/A"}
        </div>

        <div class="info">
          <strong>Title:</strong>
          ${character.title || "N/A"}
        </div>

        <div class="info">
          <strong>Gender:</strong>
          ${character.gender || "N/A"}
        </div>

        <div class="info">
          <strong>Status:</strong>
          ${character.status || "N/A"}
        </div>

        <div class="info">
          <strong>Clan:</strong>
          ${character.clan || "N/A"}
        </div>

        <div class="info">
          <strong>Grade:</strong>
          ${character.grade || "N/A"}
        </div>

        <div class="info">
          <strong>Cursed Technique:</strong>
          ${character.cursed_technique || "N/A"}
        </div>

        <div class="info">
          <strong>Domain Expansion:</strong>
          ${character.domain_expansion || "N/A"}
        </div>

      </div>
    `;

    container.appendChild(card);

  });

}

// Search Function
searchInput.addEventListener("input", function() {

  const searchValue = this.value.toLowerCase();

  const filteredCharacters = allCharacters.filter(character =>

    character.name.toLowerCase().includes(searchValue)

  );

  displayCharacters(filteredCharacters);

});

fetchCharacters();
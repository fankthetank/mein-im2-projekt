console.log("hello World!");

const searchForm = document.querySelector("#searchForm");
const searchBar = document.querySelector("#searchBar");
const randomButton = document.querySelector("#randomButton");
const kategorieChips = document.querySelectorAll(".kategorieChip");
const ergebnisSection = document.querySelector("#ergebnisSection");
const leerZustand = document.querySelector("#leerZustand");
const favoritenButton = document.querySelector("#favoritenButton");
const mainView = document.querySelector("#mainView");
const favoritenView = document.querySelector("#favoritenView");
const favoritenGallerie = document.querySelector("#favoritenGallerie");
const favoritenLeer = document.querySelector("#favoritenLeer");
const modalOverlay = document.querySelector("#modalOverlay");
const modalInhalt = document.querySelector("#modalInhalt");
const modalSchliessen = document.querySelector("#modalSchliessen");

let favoriten = JSON.parse(localStorage.getItem("cookmood-favoriten")) || [];

async function searchMeal(suchbegriff) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${suchbegriff}`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    return data.meals;
  } catch (error) {
    console.error("Fetch fehlgeschlagen:", error);
  }
}

async function searchByKategorie(kategorie) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${kategorie}`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    return data.meals;
  } catch (error) {
    console.error("Fetch fehlgeschlagen:", error);
  }
}

async function searchByHauptzutat(zutat) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${zutat}`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    return data.meals;
  } catch (error) {
    console.error("Fetch fehlgeschlagen:", error);
  }
}

async function getRandomMeal() {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/random.php`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    return data.meals[0];
  } catch (error) {
    console.error("Fetch fehlgeschlagen:", error);
  }
}

async function getMealById(id) {
  try {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const data = await response.json();
    return data.meals[0];
  } catch (error) {
    console.error("Fetch fehlgeschlagen:", error);
  }
}

// =====================
// Zutaten extrahieren
// Die MealDB speichert Zutaten als strIngredient1 bis strIngredient20
// =====================
function extractZutaten(meal) {
  const zutaten = [];

  for (let i = 1; i <= 20; i++) {
    const zutat = meal[`strIngredient${i}`];
    const menge = meal[`strMeasure${i}`];

    if (zutat && zutat.trim() !== "") {
      zutaten.push(`${menge ? menge.trim() + " " : ""}${zutat.trim()}`);
    }
  }

  return zutaten;
}

// =====================
// Card erstellen
// =====================
function createCard(meal) {
  const {
    strMeal: name,
    strMealThumb: image,
    strCategory: kategorie,
    strArea: area,
    idMeal: id,
  } = meal;

  console.log(name);

  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <button class="herzButton ${istFavorit(id) ? "aktiv" : ""}">
      ${istFavorit(id) ? "♥" : "♡"}
    </button>

    <img src="${image}" alt="${name}" />

    <div class="tags">
      ${kategorie ? `<span class="tag">${kategorie}</span>` : ""}
      ${area ? `<span class="tag">${area}</span>` : ""}
    </div>

    <h2>${name}</h2>

    <button class="detailButton">Details anzeigen</button>
  `;

  card.querySelector(".herzButton").addEventListener("click", (event) => {
    event.stopPropagation();
    toggleFavorit(meal, card.querySelector(".herzButton"));
  });

  card.querySelector(".detailButton").addEventListener("click", async () => {
    await zeigeModal(id);
  });

  return card;
}

// =====================
// Galerie anzeigen
// =====================
function zeigeGalerie(meals, titel) {
  ergebnisSection.innerHTML = "";
  leerZustand.classList.add("versteckt");

  if (!meals || meals.length === 0) {
    ergebnisSection.innerHTML =
      "<p class='keineErgebnisse'>Keine Gerichte gefunden. Versuch einen anderen Suchbegriff!</p>";
    return;
  }

  const sectionTitel = document.createElement("h3");
  sectionTitel.classList.add("sectionTitel");
  sectionTitel.textContent = `${titel} (${meals.length})`;
  ergebnisSection.appendChild(sectionTitel);

  const gallery = document.createElement("div");
  gallery.classList.add("gallery");
  ergebnisSection.appendChild(gallery);

  meals.forEach((meal) => {
    gallery.appendChild(createCard(meal));
  });
}

// =====================
// Zufallsgericht anzeigen
// =====================
function zeigeRandomGericht(meal) {
  ergebnisSection.innerHTML = "";
  leerZustand.classList.add("versteckt");

  const sectionTitel = document.createElement("h3");
  sectionTitel.classList.add("sectionTitel");
  sectionTitel.textContent = "Dein Gericht des Tages";
  ergebnisSection.appendChild(sectionTitel);

  const heroWrapper = document.createElement("div");
  heroWrapper.classList.add("heroWrapper");

  heroWrapper.innerHTML = `
    <div class="heroImgWrapper">
      <img class="heroImg" src="${meal.strMealThumb}" alt="${meal.strMeal}" />

      <button class="herzButton ${istFavorit(meal.idMeal) ? "aktiv" : ""}">
        ${istFavorit(meal.idMeal) ? "♥" : "♡"}
      </button>
    </div>

    <div class="heroInfo">
      <div class="tags">
        ${meal.strCategory ? `<span class="tag">${meal.strCategory}</span>` : ""}
        ${meal.strArea ? `<span class="tag">${meal.strArea}</span>` : ""}
      </div>

      <h2>${meal.strMeal}</h2>

      ${
        meal.strInstructions
          ? `<p class="heroKurz">${meal.strInstructions.substring(0, 100)}…</p>`
          : ""
      }

      <button class="primaryButton">Zutaten anzeigen</button>
    </div>
  `;

  heroWrapper.querySelector(".herzButton").addEventListener("click", () => {
    toggleFavorit(meal, heroWrapper.querySelector(".herzButton"));
  });

  heroWrapper.querySelector(".primaryButton").addEventListener("click", async () => {
    await zeigeModal(meal.idMeal);
  });

  ergebnisSection.appendChild(heroWrapper);
}

// =====================
// Modal anzeigen
// =====================
async function zeigeModal(id) {
  const meal = await getMealById(id);
  const zutaten = extractZutaten(meal);

  const zutatenHTML = zutaten.map((zutat) => `<li>${zutat}</li>`).join("");

  const anleitungKurz = meal.strInstructions
    ? meal.strInstructions.substring(0, 150) + "…"
    : "";

  const anleitungVoll = meal.strInstructions || "";

  modalInhalt.innerHTML = `
    <img class="modalImg" src="${meal.strMealThumb}" alt="${meal.strMeal}" />

    <div class="modalRechts">
      <div class="modalHeader">
        <div class="tags">
          ${meal.strCategory ? `<span class="tag">${meal.strCategory}</span>` : ""}
          ${meal.strArea ? `<span class="tag">${meal.strArea}</span>` : ""}
        </div>

        <h2>${meal.strMeal}</h2>
      </div>

      ${
        meal.strInstructions
          ? `
            <p class="modalKurz" id="anleitungKurz">${anleitungKurz}</p>
            <p class="modalKurz versteckt" id="anleitungVoll">${anleitungVoll}</p>
            <button class="weiterlesen" id="weiterlesenBtn">Weiterlesen ↓</button>
          `
          : ""
      }

      <h3>Zutaten</h3>

      <ul class="zutatenListe">
        ${zutatenHTML}
      </ul>

      <button class="primaryButton" id="modalSchliessenBtn">Schliessen</button>
    </div>
  `;

  const weiterlesenBtn = document.querySelector("#weiterlesenBtn");

  if (weiterlesenBtn) {
    weiterlesenBtn.addEventListener("click", () => {
      const kurz = document.querySelector("#anleitungKurz");
      const voll = document.querySelector("#anleitungVoll");

      if (voll.classList.contains("versteckt")) {
        kurz.classList.add("versteckt");
        voll.classList.remove("versteckt");
        weiterlesenBtn.textContent = "Weniger anzeigen ↑";
      } else {
        voll.classList.add("versteckt");
        kurz.classList.remove("versteckt");
        weiterlesenBtn.textContent = "Weiterlesen ↓";
      }
    });
  }

  document
    .querySelector("#modalSchliessenBtn")
    .addEventListener("click", schliesseModal);

  modalOverlay.classList.remove("versteckt");
  document.body.classList.add("modalOffen");
}

function schliesseModal() {
  modalOverlay.classList.add("versteckt");
  document.body.classList.remove("modalOffen");
}

// =====================
// Favoriten-Logik
// =====================
function istFavorit(id) {
  return favoriten.some((favorit) => favorit.idMeal === id);
}

function toggleFavorit(meal, button) {
  if (istFavorit(meal.idMeal)) {
    favoriten = favoriten.filter((favorit) => favorit.idMeal !== meal.idMeal);
    button.innerHTML = "♡";
    button.classList.remove("aktiv");
    console.log("Favorit entfernt:", meal.strMeal);
  } else {
    favoriten.push(meal);
    button.innerHTML = "♥";
    button.classList.add("aktiv");
    console.log("Favorit gespeichert:", meal.strMeal);
  }

  localStorage.setItem("cookmood-favoriten", JSON.stringify(favoriten));

  if (!favoritenView.classList.contains("versteckt")) {
    zeigeFavoriten();
  }
}

function zeigeFavoriten() {
  favoritenGallerie.innerHTML = "";

  if (favoriten.length === 0) {
    favoritenLeer.classList.remove("versteckt");
    return;
  }

  favoritenLeer.classList.add("versteckt");

  favoriten.forEach((meal) => {
    favoritenGallerie.appendChild(createCard(meal));
  });
}

// =====================
// Aktiven Chip setzen
// =====================
function setAktivenChip(aktiverChip) {
  kategorieChips.forEach((chip) => chip.classList.remove("aktiv"));

  if (aktiverChip) {
    aktiverChip.classList.add("aktiv");
  }
}

// =====================
// Event Listeners
// =====================

// Suchformular
searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const suchbegriff = searchBar.value.trim();
  console.log("Suchbegriff:", suchbegriff);

  if (!suchbegriff) return;

  setAktivenChip(null);

  const meals = await searchMeal(suchbegriff);
  console.log("Gefundene Gerichte:", meals);

  zeigeGalerie(meals, `Ergebnisse für „${suchbegriff}"`);
});

// Random-Button
randomButton.addEventListener("click", async () => {
  console.log("Zufälliges Gericht...");

  setAktivenChip(null);
  searchBar.value = "";

  const meal = await getRandomMeal();
  console.log("Zufälliges Gericht:", meal);

  zeigeRandomGericht(meal);
});

// Kategorie-Chips
kategorieChips.forEach((chip) => {
  chip.addEventListener("click", async () => {
    const typ = chip.dataset.typ;
    const wert = chip.dataset.wert;

    setAktivenChip(chip);
    searchBar.value = "";

    let meals = [];

    if (typ === "kategorie") {
      console.log("Suche nach Kategorie:", wert);
      meals = await searchByKategorie(wert);
    } else if (typ === "hauptzutat") {
      console.log("Suche nach Hauptzutat:", wert);
      meals = await searchByHauptzutat(wert);
    } else if (typ === "ueberrasch") {
      console.log("Überrasch mich!");

      const alleKategorien = [
        "Beef",
        "Chicken",
        "Dessert",
        "Lamb",
        "Miscellaneous",
        "Pasta",
        "Pork",
        "Seafood",
        "Side",
        "Starter",
        "Vegan",
        "Vegetarian",
        "Breakfast",
        "Goat",
      ];

      const zufallsKat =
        alleKategorien[Math.floor(Math.random() * alleKategorien.length)];

      console.log("Zufällige Kategorie:", zufallsKat);

      meals = await searchByKategorie(zufallsKat);
      zeigeGalerie(meals, `Überraschung: ${zufallsKat}`);
      return;
    }

    zeigeGalerie(meals, `${wert} Rezepte`);
  });
});

// Favoriten-Button
favoritenButton.addEventListener("click", () => {
  if (favoritenView.classList.contains("versteckt")) {
    mainView.classList.add("versteckt");
    favoritenView.classList.remove("versteckt");

    favoritenButton.innerHTML = "♥ Favoriten";
    favoritenButton.classList.add("aktiv");

    zeigeFavoriten();
  } else {
    favoritenView.classList.add("versteckt");
    mainView.classList.remove("versteckt");

    favoritenButton.innerHTML = "♡ Favoriten";
    favoritenButton.classList.remove("aktiv");
  }
});

// Modal schliessen
modalSchliessen.addEventListener("click", schliesseModal);

modalOverlay.addEventListener("click", (event) => {
  if (event.target === modalOverlay) {
    schliesseModal();
  }
});

// Logo-Klick → zurück zur Startseite
document.querySelector("#logo").addEventListener("click", () => {
  // Favoriten-Ansicht schliessen
  favoritenView.classList.add("versteckt");
  mainView.classList.remove("versteckt");

  // Favoriten-Button zurücksetzen
  favoritenButton.innerHTML = "♡ Favoriten";
  favoritenButton.classList.remove("aktiv");

  // Suche zurücksetzen
  searchBar.value = "";

  // Aktive Kategorie entfernen
  setAktivenChip(null);

  // Ergebnisse löschen
  ergebnisSection.innerHTML = "";

  // Start-Leerzustand wieder anzeigen
  leerZustand.classList.remove("versteckt");
});
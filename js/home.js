const genrePages = {
  platformer: "html/platformers.html",
  shooter: "html/shooters.html",
  puzzle: "html/puzzle.html",
};

const genreNames = {
  platformer: "Platformer",
  shooter: "Shooter",
  puzzle: "Puzzle",
};

const mainContent = document.querySelector("#main-content");

const pageTitle = document.createElement("h2");
pageTitle.id = "page-title";
pageTitle.classList.add("page__title");

const pageContent = document.createElement("div");
pageContent.id = "page-content";
pageContent.classList.add("page__content");

mainContent.append(pageTitle, pageContent);

let activeCard = null;

const shortDescription = (description) => {
  return description.slice(0, 150).trimEnd() + "...";
};

const multiplayerText = (isMultiplayer) => {
  return isMultiplayer ? "Multiplayer: Yes" : "Multiplayer: No";
};

const showGenreMessage = () => {
  const genres = [];

  games.forEach((game) => {
    if (!genres.includes(game.genre)) {
      genres.push(game.genre);
    }
  });

  const names = genres.map((genre) => genreNames[genre] || genre);

  pageTitle.textContent = "Welcome to the Retro Arcade";

  const message = document.createElement("p");
  message.textContent = `${games.length} classic games in ${genres.length} genres: ${names.join(", ")}. Click a title to read about the game.`;
  pageContent.append(message);
};

const closeCard = (card) => {
  card.classList.remove("active");
  card.querySelector(".game-summary").hidden = true;
  card
    .querySelector(".game-title button")
    .setAttribute("aria-expanded", "false");
};

const openCard = (card) => {
  card.classList.add("active");
  card.querySelector(".game-summary").hidden = false;
  card
    .querySelector(".game-title button")
    .setAttribute("aria-expanded", "true");
};

const toggleCard = (card) => {
  const wasOpen = card === activeCard;

  if (activeCard) {
    closeCard(activeCard);
    activeCard = null;
  }

  if (!wasOpen) {
    openCard(card);
    activeCard = card;
  }
};

const createGenreLink = (genre) => {
  const link = document.createElement("a");
  link.href = genrePages[genre];
  link.textContent = genreNames[genre] || genre;
  return link;
};

const createGameCard = (game) => {
  const card = document.createElement("article");
  card.classList.add("game-card");

  const image = document.createElement("img");
  image.classList.add("game-image");
  image.src = game.image;
  image.alt = game.title;

  const title = document.createElement("h3");
  title.classList.add("game-title");
  const titleButton = document.createElement("button");
  titleButton.type = "button";
  titleButton.textContent = game.title;
  titleButton.setAttribute("aria-expanded", "false");
  titleButton.addEventListener("click", () => toggleCard(card));
  title.append(titleButton);

  const year = document.createElement("p");
  year.textContent = `Released: ${game.year}`;

  const summary = document.createElement("p");
  summary.classList.add("game-summary");
  summary.textContent = shortDescription(game.description);
  summary.hidden = true;

  const multiplayer = document.createElement("p");
  multiplayer.textContent = multiplayerText(game.isMultiplayer);

  const genre = document.createElement("p");
  genre.append("Genre: ", createGenreLink(game.genre));

  card.append(image, title, year, summary, multiplayer, genre);
  return card;
};

const showGames = () => {
  games.forEach((game) => {
    pageContent.append(createGameCard(game));
  });
};

showGenreMessage();
showGames();

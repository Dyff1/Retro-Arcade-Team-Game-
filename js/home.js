const genreLinks = [
  { name: "Platformers", page: "html/platformers.html" },
  { name: "Puzzle", page: "html/puzzle.html" },
  { name: "Shooters", page: "html/shooters.html" },
];

const mainContent = document.querySelector("#main-content");

const pageTitle = document.createElement("h2");
pageTitle.id = "page-title";
pageTitle.classList.add("page__title");
pageTitle.textContent = "Welcome to the Retro Arcade";

const createSummary = () => {
  const summary = document.createElement("p");
  summary.id = "home-summary";
  summary.textContent =
    "Retro Arcade is a small collection of 9 classic games from 1978 to 1994, split into platformers, puzzle games and shooters.";
  return summary;
};

const message = document.createElement("p");
message.textContent = "Pick a genre to see its games.";

const nav = document.createElement("nav");
nav.id = "genre-links";
nav.classList.add("genre-links");

const linkList = document.createElement("ul");

genreLinks.forEach((genre) => {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.href = genre.page;
  link.textContent = genre.name;
  item.append(link);
  linkList.append(item);
});

nav.append(linkList);
mainContent.append(pageTitle, createSummary(), message, nav);

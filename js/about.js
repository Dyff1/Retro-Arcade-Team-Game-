const aboutContent = document.querySelector("#main-content");

const aboutTitle = document.createElement("h2");
aboutTitle.id = "page-title";
aboutTitle.classList.add("page__title");
aboutTitle.textContent = "About us";

const aboutIntro = document.createElement("p");
aboutIntro.textContent = "We are the team behind Retro Arcade. Here is a little about each of us!";

const memberAvatars = {
  Fatima: "avatar1.svg",
  Eetu: "avatar3.svg",
  Sydney: "avatar2.svg",
  Maximillian: "avatar4.svg",
  Henric: "avatar5.svg",
};

const teamList = document.createElement("div");
teamList.classList.add("team-list");

const createList = (heading, items) => {
  const wrapper = document.createElement("div");

  const title = document.createElement("h4");
  title.textContent = heading;

  const list = document.createElement("ul");

  items.forEach((text) => {
    if (text !== "") {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    }
  });

  wrapper.append(title, list);
  return wrapper;
};

const createMemberCard = (member) => {
  const card = document.createElement("article");
  card.classList.add("member-card");

  const avatar = document.createElement("img");
  avatar.classList.add("member-card__avatar");
  avatar.src = `../images/${memberAvatars[member.name]}`;
  avatar.alt = `Avatar of ${member.name}`;

  const name = document.createElement("h3");
  name.classList.add("member-card__name");
  name.textContent = member.name;

  card.append(avatar, name);

  if (member.nickName === "" && member.age === "") {
    const comingSoon = document.createElement("p");
    comingSoon.textContent = "More info coming soon!";
    card.append(comingSoon);
    return card;
  }

  const details = document.createElement("p");
  details.textContent = `"${member.nickName}" - ${member.age} years old`;

  const hobbies = createList("Hobbies", member.hobbies.map((item) => item.hobby));
  const games = createList("Favourite games", member.favGame.map((item) => item.game));

  card.append(details, hobbies, games);
  return card;
};

team.forEach((member) => {
  teamList.append(createMemberCard(member));
});

aboutContent.append(aboutTitle, aboutIntro, teamList);

const sidebarButton = document.querySelector("#sidebar-button");
const sidebar = document.querySelector(".sidebar");

sidebarButton.setAttribute("aria-expanded", "false");

const openSidebar = () => {
  sidebar.classList.add("sidebar--open");
  sidebarButton.setAttribute("aria-expanded", "true");
};

const closeSidebar = () => {
  sidebar.classList.remove("sidebar--open");
  sidebarButton.setAttribute("aria-expanded", "false");
};

const toggleSidebar = () => {
  if (sidebar.classList.contains("sidebar--open")) {
    closeSidebar();
  } else {
    openSidebar();
  }
};

sidebarButton.addEventListener("click", toggleSidebar);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSidebar();
  }
});

document.addEventListener("click", (event) => {
  const clickedSidebar = sidebar.contains(event.target);
  const clickedButton = sidebarButton.contains(event.target);

  if (!clickedSidebar && !clickedButton) {
    closeSidebar();
  }
});

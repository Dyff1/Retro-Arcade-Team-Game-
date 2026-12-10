const sidebarButton = document.querySelector("#sidebar-button");
const sidebar = document.querySelector(".sidebar");
const sidebarLinks = sidebar.querySelectorAll("a");

let pinned = false;
let closeTimer = null;

sidebarButton.setAttribute("aria-expanded", "false");

const openSidebar = () => {
  clearTimeout(closeTimer);
  sidebar.classList.add("sidebar--open");
  sidebarButton.setAttribute("aria-expanded", "true");
};

const closeSidebar = () => {
  clearTimeout(closeTimer);
  pinned = false;
  sidebar.classList.remove("sidebar--open");
  sidebarButton.setAttribute("aria-expanded", "false");
};

const closeAfterHover = () => {
  if (!pinned) {
    closeTimer = setTimeout(closeSidebar, 300);
  }
};

sidebarButton.addEventListener("click", () => {
  if (pinned) {
    closeSidebar();
  } else {
    pinned = true;
    openSidebar();
  }
});

sidebarButton.addEventListener("mouseenter", openSidebar);
sidebar.addEventListener("mouseenter", openSidebar);
sidebarButton.addEventListener("mouseleave", closeAfterHover);
sidebar.addEventListener("mouseleave", closeAfterHover);

sidebarLinks.forEach((link) => {
  if (link.pathname === window.location.pathname) {
    link.classList.add("sidebar__link--active");
    link.setAttribute("aria-current", "page");

    link.addEventListener("click", (event) => {
      event.preventDefault();
      closeSidebar();
    });
  }
});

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

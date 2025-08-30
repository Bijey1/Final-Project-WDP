const menu = document.getElementById("menu");
const dropMenu = document.getElementById("drop");
const home = document.querySelector(".home-container");
const about = document.querySelector(".about-container");
const team = document.querySelector(".team-container");

//DROP BAR MENU IN CUSTOM PAGE HTML
function drop() {
  let count = 0;
  if (count == 0) {
    dropMenu.classList.add("drop-container");
  }
  // Toggle the 'visible' class on the drop menu
  dropMenu.classList.toggle("visible");
  home.classList.toggle("menu-container-active");
  about.classList.toggle("menu-container-active");
  team.classList.toggle("menu-container-active");
}

home.addEventListener("mouseenter", function () {
  let homeIcon = document.querySelector(".home");
  homeIcon.src = "../image/header/blackHouse.png";
});

home.addEventListener("mouseleave", function () {
  let homeIcon = document.querySelector(".home");
  homeIcon.src = "../image/header/home.png";
});

about.addEventListener("mouseenter", function () {
  let aboutIcon = document.querySelector(".about");
  aboutIcon.src = "../image/header/aboutBlack.png";
});

about.addEventListener("mouseleave", function () {
  let aboutIcon = document.querySelector(".about");
  aboutIcon.src = "../image/header/about.png";
});

team.addEventListener("mouseenter", function () {
  let teamIcon = document.querySelector(".team");
  teamIcon.src = "../image/header/groupBlack.png";
});

team.addEventListener("mouseleave", function () {
  let teamIcon = document.querySelector(".team");
  teamIcon.src = "../image/header/group.png";
});

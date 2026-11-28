// Get the elements
const hamburger = document.querySelector(".hamburger");

// Add click event listener to the hamburger menu

hamburger.addEventListener("click", () => {
  navDrawer.classList.toggle("active-drawer");
  hamburger.classList.toggle("hamburger-active");
});

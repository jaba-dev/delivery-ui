const floorSelect = document.getElementById("floor-select");
const floorDisplay = document.getElementById("floor-display");

const infoToggle = document.getElementById("info-toggle");
const infoDrawer = document.getElementById("info-drawer");
const wordSelect = document.getElementById("word-select");
// Restore previously selected floor
const lastFloor = localStorage.getItem("lastFloor");

if (lastFloor) {
  floorDisplay.textContent = lastFloor;
  floorSelect.value = lastFloor;
}

// Restore previously selected word independently
const lastWord = localStorage.getItem("lastWord");

if (lastWord !== null) {
  wordSelect.value = lastWord;
}

// Save and display selected floor
floorSelect.addEventListener("change", () => {
  const floor = floorSelect.value;

  floorDisplay.textContent = floor;

  localStorage.setItem("lastFloor", floor);
});

// Toggle additional information drawer
infoToggle.addEventListener("click", () => {
  const isOpen = infoDrawer.classList.toggle("active");
  infoToggle.classList.toggle("when-expanded");
  infoToggle.setAttribute("aria-expanded", isOpen);
});

// Save selected word independently
wordSelect.addEventListener("change", () => {
  const word = wordSelect.value;

  localStorage.setItem("lastWord", word);
});

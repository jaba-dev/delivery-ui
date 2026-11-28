const floorSelect = document.getElementById("floor-select");
const floorDisplay = document.getElementById("floor-display");

// Restore previously selected floor on page load
const lastFloor = localStorage.getItem("lastFloor");

if (lastFloor) {
  floorDisplay.textContent = lastFloor;
}

// Save and display selected floor
floorSelect.addEventListener("change", () => {
  const floor = floorSelect.value;

  floorDisplay.textContent = floor;

  localStorage.setItem("lastFloor", floor);
});

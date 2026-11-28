const floorSelect = document.getElementById("floor-select");
const floorDisplay = document.getElementById("floor-display");

floorSelect.addEventListener("change", () => {
  floorDisplay.textContent = floorSelect.value;
});

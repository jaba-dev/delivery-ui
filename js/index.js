const orderNumbers = Array.from({ length: 1000 }, (_, index) =>
  String(index).padStart(3, "0")
);

const orderInput = document.getElementById("order-input");
const suggestions = document.getElementById("suggestions");
const selectedOrder = document.getElementById("selected-order");
const clearButton = document.getElementById("clear-order");

// Restore previously selected order on page load
const lastOrder = localStorage.getItem("lastOrder");

if (lastOrder) {
  selectedOrder.innerHTML = lastOrder
    .split("")
    .map((digit) => `<span>${digit}</span>`)
    .join("");
}

// Display matching suggestions
orderInput.addEventListener("input", () => {
  const query = orderInput.value.trim();

  suggestions.innerHTML = "";
  selectedOrder.textContent = "";

  if (!/^\d{1,3}$/.test(query)) {
    return;
  }

  const matches = orderNumbers.filter((number) => number.startsWith(query));

  matches.forEach((number) => {
    const option = document.createElement("div");

    option.classList.add("suggestion");
    option.textContent = number;

    option.addEventListener("click", () => {
      selectedOrder.innerHTML = number
        .split("")
        .map((digit) => `<span>${digit}</span>`)
        .join("");

      // Save selected order
      localStorage.setItem("lastOrder", number);

      orderInput.value = "";
      suggestions.innerHTML = "";
    });

    suggestions.appendChild(option);
  });
});

// Clear selection
clearButton.addEventListener("click", () => {
  localStorage.removeItem("lastOrder");

  orderInput.value = "";
  suggestions.innerHTML = "";
  selectedOrder.textContent = "";
  orderInput.focus();
});

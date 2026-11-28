const orderNumbers = Array.from({ length: 1000 }, (_, index) =>
  String(index).padStart(3, "0")
);

const recipientForm = document.getElementById("recipient-form");
const carousel = document.getElementById("recipient-carousel");

const slides = document.querySelectorAll(".carousel-slide");
const carouselTrack = document.querySelector(".carousel-track");

const entranceInput = document.getElementById("entrance");
const floorInput = document.getElementById("floor");
const apartmentInput = document.getElementById("apartment");
const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");

const previousButton = document.getElementById("previous-slide");
const nextButton = document.getElementById("next-slide");
const slideCounter = document.getElementById("slide-counter");

const suggestions = document.getElementById("recipient-suggestions");

let currentSlide = 0;

// Find matching recipients when entrance or floor changes
function findRecipients() {
  const entrance = entranceInput.value;
  const floor = floorInput.value;

  suggestions.innerHTML = "";

  if (!entrance || !floor) return;

  const recipients = JSON.parse(localStorage.getItem("recipients") || "[]");

  const matches = recipients.filter(
    (recipient) => recipient.entrance === entrance && recipient.floor === floor
  );

  matches.forEach((recipient) => {
    const option = document.createElement("div");

    option.classList.add("suggestion");

    option.textContent = `${recipient.firstName} ${recipient.lastName} — Apartment ${recipient.apartment}`;

    option.addEventListener("click", () => {
      apartmentInput.value = recipient.apartment;
      firstNameInput.value = recipient.firstName;
      lastNameInput.value = recipient.lastName;

      suggestions.innerHTML = "";
    });

    suggestions.appendChild(option);
  });
}

// Listen for entrance and floor changes
entranceInput.addEventListener("change", findRecipients);
floorInput.addEventListener("change", findRecipients);

// Submit recipient information
recipientForm.addEventListener("submit", (event) => {
  event.preventDefault();

  // Get form values
  const entrance = entranceInput.value;
  const floor = floorInput.value;
  const apartment = apartmentInput.value;
  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();

  // Save recipient to localStorage
  const recipient = {
    firstName,
    lastName,
    entrance,
    floor,
    apartment,
  };

  const recipients = JSON.parse(localStorage.getItem("recipients") || "[]");

  // Avoid saving an identical record twice
  const alreadyExists = recipients.some(
    (item) =>
      item.firstName === recipient.firstName &&
      item.lastName === recipient.lastName &&
      item.entrance === recipient.entrance &&
      item.floor === recipient.floor &&
      item.apartment === recipient.apartment
  );

  if (!alreadyExists) {
    recipients.push(recipient);

    localStorage.setItem("recipients", JSON.stringify(recipients));
  }

  // Display information on slides
  document.getElementById("display-entrance").textContent = entrance;
  document.getElementById("display-floor").textContent = floor;
  document.getElementById("display-apartment").textContent = apartment;

  const firstNameDisplay = document.getElementById("display-first-name");
  const lastNameDisplay = document.getElementById("display-last-name");

  firstNameDisplay.textContent = firstName;
  lastNameDisplay.textContent = lastName;

  // Reduce font size if either name is longer than 10 characters
  firstNameDisplay.classList.remove("small-name");
  lastNameDisplay.classList.remove("small-name");

  if (firstName.length > 10 || lastName.length > 10) {
    firstNameDisplay.classList.add("small-name");
    lastNameDisplay.classList.add("small-name");
  }

  // Enter presentation mode
  document.body.classList.add("presentation-mode");

  recipientForm.hidden = true;
  carousel.hidden = false;

  // Start from first slide
  currentSlide = 0;
  showSlide(currentSlide);
});

// Display selected slide
function showSlide(index) {
  carouselTrack.style.transform = `translateX(-${index * 100}%)`;

  // slideCounter.textContent = `${index + 1} / ${slides.length}`;
}

// Previous slide
previousButton.addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;

  showSlide(currentSlide);
});

// Next slide
nextButton.addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;

  showSlide(currentSlide);
});

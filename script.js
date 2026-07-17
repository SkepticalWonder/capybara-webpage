const button = document.querySelector("#capybara-button");
const imageContainer = document.querySelector("#image-container");

button.addEventListener("click", function () {
  const capybaraImage = document.createElement("img");

  capybaraImage.src =
    "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Capybaracropped.jpg/500px-Capybaracropped.jpg";

  capybaraImage.alt = "A capybara near the water";

  imageContainer.replaceChildren(capybaraImage);
});

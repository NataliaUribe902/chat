import { messageList, container } from "../utils/constants.js";
import UserCard from "../components/UserCard.js";
import DefaultCard from "../components/DefaultCard.js";
import Section from "../components/Section.js";
import FormValidator from "../components/FormValidator.js";

const newText = new Section(
  {
    data: messageList,
    renderer: (item) => {
      let cardInstance;
      if (item.name) {
        cardInstance = new UserCard(item, "#template1");
      } else {
        cardInstance = new DefaultCard(item, "#template2");
      }
      return cardInstance.generateCard();
    },
  },
  ".container1"
);
newText.renderItems();

const form = new FormValidator(
  {
    formSelector: "#template3",
    handleFormSubmit: (item) => {
      const card = new UserCard(item, "#template2");
      const cardElement = card.generateCard();
      newText.setItem(cardElement);
    },
  },
  ".container2"
);

const formRenderer = new Section(
  { data: [], renderer: () => {} },
  ".container2"
);

const formElement = form.generateForm();
formRenderer.setItem(formElement);

// BOTONES
const buttons = document.querySelectorAll(".icons_buttons");
const galleryInput = document.getElementById("galleryInput");

// BOTÓN GALERÍA (ícono imagen)
buttons[1].addEventListener("click", () => {
  galleryInput.click();
});

// CUANDO SE SELECCIONA UNA IMAGEN
galleryInput.addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Selecciona una imagen válida");
    return;
  }

  console.log("Imagen seleccionada:", file);

  // Ejemplo: mostrar preview
  const img = document.createElement("img");
  img.src = URL.createObjectURL(file);
  img.style.maxWidth = "150px";
  document.querySelector(".container1").appendChild(img);
});

// BOTÓN MICRÓFONO
buttons[2].addEventListener("click", async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    console.log("Micrófono activado 🎤", stream);

    alert("Micrófono activado correctamente");

    // Si luego quieres grabar, aquí se usaría MediaRecorder
  } catch (error) {
    console.error("Error al acceder al micrófono:", error);
    alert("Permiso de micrófono denegado ❌");
  }
});

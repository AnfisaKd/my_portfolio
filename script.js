// Обработка формы портфолио.
// Сейчас форма проверяет данные и показывает сообщение, но не отправляет их на сервер.

const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = contactForm.elements.name;
    const emailInput = contactForm.elements.email;
    const messageInput = contactForm.elements.message;

    const visitorName = nameInput.value.trim();
    const visitorEmail = emailInput.value.trim();
    const visitorMessage = messageInput.value.trim();

    // Пример типов данных и оператора typeof.
    const isNameText = typeof visitorName === "string";
    const isEmailText = typeof visitorEmail === "string";

    // Оператор сравнения и условный оператор if.
    if (
      isNameText &&
      isEmailText &&
      visitorName !== "" &&
      visitorEmail !== "" &&
      visitorMessage !== ""
    ) {
      formMessage.textContent =
        `Спасибо, ${visitorName}! Форма заполнена. Для реальной отправки нужен сервер.`;
      contactForm.reset();
    } else {
      formMessage.textContent =
        "Пожалуйста, заполните имя, e-mail и сообщение.";
    }
  });
}
// Просмотр работ в большом размере
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const closeButton = document.querySelector('.lightbox-close');

const workImages = document.querySelectorAll('.arch img');

// Открытие изображения
workImages.forEach(image => {
    image.addEventListener('click', () => {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.showModal();
    });
});

// Закрытие по крестику
closeButton.addEventListener('click', () => {
    lightbox.close();
});

// Закрытие по нажатию на затемнённый фон
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});

// Очистка изображения после закрытия
lightbox.addEventListener('close', () => {
    lightboxImage.src = '';
});
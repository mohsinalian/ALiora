"use strict";

// nav bar animation
const nav = document.querySelector(".nav");
const hoverHandler = function (e) {
  if (e.target.classList.contains("item")) {
    const links = e.target.closest("nav").querySelectorAll(".item");
    links.forEach((element) => {
      if (element !== e.target) {
        element.style.opacity = this;
      }
    });
  }
};

nav.addEventListener("mouseover", hoverHandler.bind(0.5));
nav.addEventListener("mouseout", hoverHandler.bind(1));

//
// scroll to faq section
const scrollToFaq = document.querySelector(".faq-scroll");
const faqSection = document.querySelector(".faq-section");
scrollToFaq.addEventListener("click", function () {
  faqSection.scrollIntoView({
    behavior: "smooth",
  });
});

//

const faqs = document.querySelectorAll(".faq button");
faqs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    btn.classList.toggle("faq-active");
    content.classList.toggle("open");
  });
});
// loading

const loader = document.querySelector(".loader");
const main = document.querySelector(".main-app");

//   //  //  //  // // /// ////
// window.addEventListener("load", function () {
//   loader.classList.add("hidden");
//   main.classList.remove("hidden");
//   // hideDummyCard();
//   // card.classList.remove();
// });

// const dummyCard = document.querySelectorAll(".dummy-card");
// const hideDummyCard = function () {
//   dummyCard.forEach((card) => card.classList.add("hidden"));
// };
const card = document.querySelector(".card");

// products loader
const allProducts = [
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
  },
];

const productContainer = document.querySelector(".container");

allProducts.forEach((product) => {
  let html = `        <div class="card">
          <img src="${product.img}" alt="Perfume" />
          <div class="card-body">
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <div class="price">${product.price}</div>
            <a href="#" class="btn">Add to Cart</a>
          </div>
        </div>`;

  productContainer.insertAdjacentHTML("beforeend", html);
});

// window.addEventListener("load", function () {
//   // hideDummyCard();
//   // card.classList.remove(hidden);
// });

// contact pop up
const emailForm = document.getElementById("contact-form");
const contactBtn = document.querySelector(".contact-btn");
const contactModal = document.querySelector(".contact-modal");
const overly = document.querySelector(".overlay");
contactBtn.addEventListener("click", function (e) {
  e.preventDefault();
  emailForm.classList.remove("hidden");
  mailSentSucess.classList.add("hidden");

  contactModal.classList.add("active");
  overly.classList.remove("hidden");
});

const body = document.querySelector("body");

body.addEventListener("click", function (e) {
  if (
    e.target.classList.contains("contact-modal-close") ||
    e.target.classList.contains("overlay")
  ) {
    contactModal.classList.remove("active");
    overly.classList.add("hidden");
  }
});

// video player

// email js
const mailSentSucess = document.querySelector(".email-sent");
const allInputFields = document.querySelectorAll(".input-field");
const inputMessage = document.querySelector("#email-body");

emailjs.init({
  publicKey: "jqgqHAo92SSMVzvz6",
});

(function () {
  // https://dashboard.emailjs.com/admin/account
  emailjs.init({
    publicKey: "jqgqHAo92SSMVzvz6",
  });
})();

window.onload = function () {
  document
    .getElementById("contact-form")
    .addEventListener("submit", function (event) {
      event.preventDefault();
      inputMessage.value = "";
      allInputFields.forEach((f) => {
        f.value = "";
      });
      // these IDs from the previous steps
      emailjs.sendForm("service_j6m6yom", "template_a0wzkup", this).then(
        () => {
          emailForm.classList.add("hidden");
          mailSentSucess.classList.remove("hidden");

          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error);
        }
      );
    });
};

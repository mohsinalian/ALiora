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
  slideMenu.style.transform = "translateX(100%)";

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
    id: 1,
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
    id: 2,
  },
  {
    img: "img/p1.jpg",
    name: "Celestiny",
    price: "2499 Rs",
    description: "A premium fragrance for those who love elegance and class.",
    id: 3,
  },
];

const productContainer = document.querySelector(".container");

allProducts.forEach((product) => {
  let html = `        <div  class="card" data-product-id=${product.id}>
          <img src="${product.img}" alt="Perfume" />
          <div class="card-body">
            <h2>${product.name}</h2>
            <p>${product.description}</p>
            <div class="price">${product.price}</div>
            <a href="product.html" class="btn">Order Now</a>
          </div>
        </div>`;

  productContainer.insertAdjacentHTML("beforeend", html);
});

// window.addEventListener("load", function () {
//   // hideDummyCard();
//   // card.classList.remove(hidden);
// });

// function close popUP
const emailForm = document.getElementById("contact-form");
const contactBtn = document.querySelector(".contact-btn");
const contactModal = document.querySelector(".contact-modal");
const giftingModal = document.querySelector(".gifting-modal");
const overly = document.querySelector(".overlay");

const closeModel = function (e) {
  if (
    e.target.classList.contains("modal-close") ||
    e.target.classList.contains("overlay")
  ) {
    this.classList.remove("active");
    overly.classList.add("hidden");
  }
};

// contact modal
//open
contactBtn.addEventListener("click", function (e) {
  e.preventDefault();
  emailForm.classList.remove("hidden");
  mailSentSucess.classList.add("hidden");

  contactModal.classList.add("active");
  overly.classList.remove("hidden");
});

const body = document.querySelector("body");
//close
body.addEventListener("click", closeModel.bind(contactModal));

// gifting model
// open
const giftingBtn = document.querySelector(".gifting-btn");

giftingBtn.addEventListener("click", function (e) {
  e.preventDefault();

  giftingModal.classList.add("active");
  overly.classList.remove("hidden");
});

// close
body.addEventListener("click", closeModel.bind(giftingModal));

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

      // these IDs from the previous steps
      emailjs.sendForm("service_j6m6yom", "template_a0wzkup", this).then(
        () => {
          emailForm.classList.add("hidden");
          mailSentSucess.classList.remove("hidden");

          console.log("SUCCESS!");
          inputMessage.value = "";
          allInputFields.forEach((f) => {
            f.value = "";
          });
        },
        (error) => {
          console.log("FAILED...", error);
        }
      );
    });
};

// load products on product page

body.addEventListener("click", function (e) {
  // e.preventDefault();

  let productEl = e.target.closest(".card");
  console.log(productEl);

  const sendData = function (data) {
    sessionStorage.setItem("product", JSON.stringify(data));
  };

  if (productEl) {
    const id = +productEl.getAttribute("data-product-id");
    allProducts.forEach((product) => {
      if (id === product.id) {
        console.log(product);
        sendData(product);
      }
    });
  }
});

// slide menu

const slideMenuBtn = document.querySelector(".menu-btn");
const closeMenuBtn = document.querySelector(".menu-close-btn");
const slideMenu = document.querySelector(".menu");
slideMenuBtn.addEventListener("click", function () {
  slideMenu.style.transform = "translateX(0%)";
});

closeMenuBtn.addEventListener(
  "click",
  () => (slideMenu.style.transform = "translateX(100%)")
);

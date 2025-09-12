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
const faqs = document.querySelectorAll(".faq button");
faqs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    btn.classList.toggle("active");
    content.classList.toggle("open");
  });
});
// loading
const dummyCard = document.querySelectorAll(".dummy-card");
const hideDummyCard = function () {
  dummyCard.forEach((card) => card.classList.add("hidden"));
};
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

window.addEventListener("load", function () {
  hideDummyCard();
  card.classList.remove(hidden);
});

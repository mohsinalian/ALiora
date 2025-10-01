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
const scrollToFaq = document.querySelectorAll(".faq-scroll");
console.log(scrollToFaq);
const faqSection = document.querySelector(".faq-section");
scrollToFaq.forEach((btn) =>
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    slideMenu.style.transform = "translateX(100%)";

    faqSection.scrollIntoView({
      behavior: "smooth",
    });
  })
);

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
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2450.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note. 30ml Bottle price is 1750.00 pkr",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 1,
  },
  {
    img: "img/02.jpg",
    imgCh02: "img/02-2.jpg",
    imgCh03: "img/02-3.jpg",
    name: "Vibe",
    price: "PKR 3000.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Vibe opens the way to confidence and freshness, a fragrance that awakens energy with every note. 30ml Bottle price is 2100.00 pkr",
    description:
      "vibe is a captivating fragrance crafted as an impression of janan sports, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Vibe",
    Tnotes:
      "Bergamot, Lemon, Pineapple, Pink Pepper, Blackcurrant, Plum, Mandarin",
    Mnotes: "Rose, Geranium, Jasmine, Lily of the valley",
    Bnotes: " Cedarwood, Patchouli, Ambergris, Tonka, Vanilla, Musk",
    longevity: "Up to 9–12 hours",
    id: 2,
  },
  {
    img: "img/03.jpg",
    imgCh02: "img/03-2.jpg",
    imgCh03: "img/03-3.jpg",
    name: "Liora",
    price: "PKR 2450.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note. 30ml Bottle price is 1750.00 pkr",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 3,
  },
  {
    img: "img/04.jpg",
    imgCh02: "img/04-2.jpg",
    imgCh03: "img/04-3.jpg",
    name: "Roselith",
    price: "PKR 2700.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.30ml Bottle price is 1900.00 pkr",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 4,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 5,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 6,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 7,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 8,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 9,
  },
  {
    img: "img/01.jpg",
    imgCh02: "img/01-2.jpg",
    imgCh03: "img/01-3.jpg",
    name: "Portal",
    price: "PKR 2799.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note.",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Up to 8–10 hours",
    id: 10,
  },
];

const productContainer = document.querySelector(".container");

allProducts.forEach((product) => {
  let html = `        <div  class="card" data-product-id=${product.id}>
          <img src="${product.img}" alt="Perfume" />
          <div class="card-body">
            <h2>${product.name}</h2>
            <p>${product.subtitle}</p>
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
const contactBtn = document.querySelectorAll(".contact-btn");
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
contactBtn.forEach((btn) =>
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    emailForm.classList.remove("hidden");
    mailSentSucess.classList.add("hidden");

    contactModal.classList.add("active");
    overly.classList.remove("hidden");
  })
);

const body = document.querySelector("body");
//close
body.addEventListener("click", closeModel.bind(contactModal));

// gifting model
// open
const giftingBtn = document.querySelectorAll(".gifting-btn");

giftingBtn.forEach((btn) =>
  btn.addEventListener("click", function (e) {
    e.preventDefault();

    giftingModal.classList.add("active");
    overly.classList.remove("hidden");
  })
);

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

  const sendData = function (data) {
    sessionStorage.setItem("product", JSON.stringify(data));
  };

  if (productEl) {
    const id = +productEl.getAttribute("data-product-id");
    allProducts.forEach((product) => {
      if (id === product.id) {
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

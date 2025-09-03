"use strict";

// nav bar animation
const nav = document.querySelector(".nav");
const hoverHandler = function (e) {
  if (e.target.classList.contains("item")) {
    e.preventDefault();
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

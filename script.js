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

const card = document.querySelector(".card");

// products loader
const allProducts = [
  {
    img: "img/00-1.webp",
    imgCh02: "img/00-2.webp",
    imgCh03: "img/00-3.webp",
    name: "Testors",
    price: "PKR 1150.00",
    price30: "PKR 1150.00",
    subtitle: "Enjoy Multiple Fragrances at Once!",
    forGender: "Testor",
    subDescription: "You can Choose any five testers!",
    description: "Five Fabulous Fragrances that will make you a addict. ",
    pdTitle: "Aliora — Samples",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Longevity : Up to 6–8 hours Avg",
    id: 0,
  },
  {
    img: "img/01.webp",
    imgCh02: "img/01-2.webp",
    imgCh03: "img/01-3.webp",
    name: "Portal",
    price: "PKR 2450.00",
    price30: "PKR 1750.00",
    subtitle: "A premium fragrance for those who love elegance and class.",
    forGender: "FOR MEN",
    subDescription:
      "Portal opens the way to confidence and freshness, a fragrance that awakens energy with every note. 30ml Bottle price is 1750.00 pkr",
    description:
      "Portal is a captivating fragrance crafted as an impression of Joop! Jump, carrying the same bold and refreshing spirit that men love. With its vibrant blend of energetic freshness and modern elegance, Portal is designed to inspire confidence and charm, making it the perfect everyday scent for those who want to stand out effortlessly.",
    pdTitle: "Aliora — Protal",
    Tnotes: "Grapefruit, Caraway, Rosemary",
    Mnotes: "Heliotrope, Coriander, Vodka",
    Bnotes: "Tonka Bean, Musk, Vetiver",
    longevity: "Longevity : Up to 6–8 hours",
    id: 1,
  },
  {
    img: "img/02.webp",
    imgCh02: "img/02-2.webp",
    imgCh03: "img/02-3.webp",
    name: "Vibe",
    price: "PKR 3000.00",
    price30: "PKR 2100.00",
    subtitle: "Energy in Every Note.",
    subDescription:
      "Unleash your inner drive with a scent that keeps up with your spirit — fresh, confident, and unstoppable. 30ml Bottle price is 2100.00 pkr",
    forGender: "FOR MEN",

    description:
      "Vibe is crafted for those who live life in motion — bold, adventurous, and full of energy. Its refreshing top notes awaken the senses, while the subtle heart of woods and spice keeps you grounded with effortless charm. Whether you’re chasing goals or enjoying the moment, this fragrance moves with your rhythm and keeps you feeling alive all day long. At its essence, it draws inspiration from the iconic Janan Sports, reimagined with a modern and dynamic touch.",
    pdTitle: "Aliora — Vibe",
    Tnotes:
      "Bergamot, Lemon, Pineapple, Pink Pepper, Blackcurrant, Plum, Mandarin",
    Mnotes: "Rose, Geranium, Jasmine, Lily of the valley",
    Bnotes: " Cedarwood, Patchouli, Ambergris, Tonka, Vanilla, Musk",
    longevity: "Longevity : Up to 6–8 hours",
    id: 2,
  },
  {
    img: "img/03.webp",
    imgCh02: "img/03-2.webp",
    imgCh03: "img/03-3.webp",
    name: "Liora",
    price: "PKR 2450.00",
    price30: "PKR 1750.00",
    forGender: "FOR MEN",
    subtitle: "The Spark of Attraction.",
    subDescription:
      "A fragrance that speaks of passion, ambition, and timeless allure — crafted for the man who knows what he wants. 30ml Bottle price is 1750.00 pkr",

    description:
      "Liora ignites the senses with a captivating blend of warmth and confidence. The fragrance opens with a burst of citrus and apple freshness, gently melting into a heart of rose and patchouli that reflects sophistication and charm. As the scent settles, notes of vanilla and musk leave a deep, irresistible trail — one that defines presence and power. This masterpiece finds its inspiration in the iconic Dunhill Desire, capturing the same magnetic essence with a refined modern touch.",
    pdTitle: "Aliora — Liora",
    Tnotes: "Apple, Lemon, Bergamot and Orange Blossom",
    Mnotes: "Rose, Teak Wood and Patchouli",
    Bnotes: "Vanilla and Musk",
    longevity: "Longevity : Up to 6–7 hours",
    id: 3,
  },
  {
    img: "img/04.webp",
    imgCh02: "img/04-2.webp",
    imgCh03: "img/04-3.webp",
    name: "Roselith",
    price: "PKR 2700.00",
    price30: "PKR 1900.00",
    subtitle: "Where Grace Meets Bloom.",
    subDescription:
      "A delicate dance of floral elegance — soft, radiant, and effortlessly feminine. 30ml Bottle price is 1900.00 pkr",
    forGender: "FOR WOMEN",

    description:
      "Roselith is a fragrance that celebrates the beauty of femininity in full bloom. It opens with sparkling citrus notes that gently unfold into a heart of peony, rose, and magnolia — a bouquet that feels like a whisper of spring. The base lingers with warm sandalwood and soft musk, wrapping the skin in a lasting aura of grace and charm. This enchanting creation draws its inspiration from the timeless Gucci Flora, capturing its floral sophistication with a touch of modern aliora.",
    pdTitle: "Aliora — Roselith",
    Tnotes: " Peony, Citruses and Mandarin Orange",
    Mnotes: "Osmanthus and Rose",
    Bnotes: "Sandalwood and Patchouli.",
    longevity: "Longevity : Up to 7–9 hours",
    id: 4,
  },
  {
    img: "img/05.webp",
    imgCh02: "img/05-2.webp",
    imgCh03: "img/05-3.webp",
    name: "Super Nova",
    price: "PKR 2350.00",
    price30: "PKR 1650.00",

    subtitle: "Bold. Timeless. Magnetic.",
    subDescription:
      "A fragrance that defines confidence — refined yet daring, crafted for the man who leaves a lasting mark wherever he goes.  30ml Bottle price is 1650.00 pkr",
    forGender: "FOR MEN",

    description:
      "Super Nova embodies the spirit of strength and sophistication. It opens with fresh bursts of bergamot and lavender, evoking clarity and charisma. As it evolves, notes of oakmoss and cedarwood emerge, grounding the scent in quiet power and timeless masculinity. Every note speaks of ambition, elegance, and the confidence of a man who knows his worth. This distinguished creation takes inspiration from the legendary Montblanc Legend, mirroring its essence of classic refinement with a contemporary edge.",
    pdTitle: "Aliora — Super Nova",
    Tnotes: "Lavender, Pineapple, Bergamot and Lemon Verbena",
    Mnotes: "Red Apple, Geranium, Coumarin and Rose",
    Bnotes: "Tonka Bean and Sandalwood.",
    longevity: "Longevity : Up to 7–8 hours",
    id: 5,
  },
  {
    img: "img/06.webp",
    imgCh02: "img/06-2.webp",
    imgCh03: "img/06-3.webp",
    name: "White Sky",
    price: "PKR 2850.00",
    price30: "PKR 1999.00",

    subtitle: "Fearless Freshness. Endless Power.",
    subDescription:
      "A scent that captures the spirit of bold ambition — sharp, vibrant, and unstoppable like the wild within you. 30ml Bottle price is 1699.00 pkr",
    forGender: "FOR MEN",

    description:
      "White Sky is a fragrance born from strength and clarity. It opens with a burst of citrus and grapefruit zest, awakening the senses with a surge of energy. As it settles, soft amber and woody undertones create a balanced harmony between freshness and depth — a reminder that true power lies in calm confidence. Designed for those who dare to rise above limits and shine under any sky, it’s the scent of victory and vitality. This invigorating creation finds its essence in the iconic Bulgari Tiger, reflecting its fearless freshness with a refined, modern twist.",
    pdTitle: "Aliora — White Sky",
    Tnotes: "Clove and Lemon",
    Mnotes: "Milk, Rose and Davana",
    Bnotes: "Amber, Frankincense, Patchouli and Labdanum.",
    longevity: "Longevity : Up to 8–10 hours",
    id: 6,
  },
  {
    img: "img/07.webp",
    imgCh02: "img/07-2.webp",
    imgCh03: "img/07-3.webp",
    name: "Dream Lady",
    price: "PKR 2400.00",
    price30: "PKR 1650.00",

    subtitle: "Whispers of Love, Wrapped in Elegance.",
    subDescription:
      "A fragrance that captures the heart — soft, floral, and irresistibly graceful. 30ml Bottle price is 1650.00 pkr",
    forGender: "FOR WOMEN",

    description:
      "Dream Lady is a poetic blend that celebrates the charm of a woman’s essence — gentle yet captivating. The fragrance opens with sparkling notes of citrus and rose petals that flow into a heart of jasmine and lily, creating a floral harmony that feels both romantic and timeless. As it settles, warm amber and musk embrace the skin with a lingering touch of sweetness and serenity. Every note tells a story of affection, beauty, and elegance. This mesmerizing creation draws its inspiration from the enchanting Rasasi Romance, bringing its tender allure to life in a modern, dreamy form.",
    pdTitle: "Aliora — Dream lady",
    Tnotes: "Hyacinth, Ylang-Ylang, Galbanum, Raspberry, Peach and Apricot",
    Mnotes: "Jasmine and Rose",
    Bnotes: "Powdery Notes, Musk, Sandalwood, Amber and Cedar.",
    longevity: "Longevity : Up to 7–9 hours",
    id: 7,
  },
  {
    img: "img/08.webp",
    imgCh02: "img/08-2.webp",
    imgCh03: "img/08-3.webp",
    name: "Jade Aura",
    price: "PKR 2450.00",
    price30: "PKR 1750.00",

    subtitle: "A symphony of freshness and modern elegance.",
    subDescription:
      "Jade Aura embodies confidence and calm in perfect balance. Its fresh green notes meet warm woods and musk, creating a fragrance that feels both uplifting and timeless — a modern classic reborn. 30ml Bottle price is 1650.00 pkr",
    forGender: "FOR MEN",

    description:
      "Jade Aura is a serene expression of modern sophistication — fresh, confident, and effortlessly alluring. The fragrance begins with a crisp burst of green mandarin and saffron, awakening the senses with pure vibrance. At its heart lies a graceful blend of iris and cedar, evoking balance between calmness and strength. As it settles, a soft trace of amber and musk unfolds, leaving behind a warm, magnetic trail that feels both comforting and captivating. Every note reflects the poise of a spirit that shines quietly yet powerfully. This captivating creation draws its inspiration from the timeless Mania, reimagining its refined energy in a contemporary, jade-toned aura.",
    pdTitle: "Aliora — Jade Aura",
    Tnotes: " Mandarin Orange, Saffron and Citrus Leaves",
    Mnotes: "Cedar and Vetiver",
    Bnotes: " Musk and Amber",
    longevity: "Longevity : Up to 6–7 hours",
    id: 8,
  },
  {
    img: "img/09.webp",
    imgCh02: "img/09-2.webp",
    imgCh03: "img/09-3.webp",
    name: "Crave",
    price: "PKR 2450.00",
    price30: "PKR 1750.00",

    subtitle: "A bold blend of charm and confidence.",
    subDescription:
      "Crave captures the magnetic allure of the modern man — effortlessly stylish, confident, and driven. With fresh citrus opening and a sensual woody base, it embodies sophistication that leaves a lasting impression. 30ml Bottle price is 1650.00 pkr",
    forGender: "FOR MEN",

    description:
      "Crave is a statement of refined masculinity — bold, fresh, and irresistibly confident. The fragrance opens with sparkling notes of bergamot and mandarin, introducing an invigorating brightness that commands attention. At its heart, spicy cardamom and cedarwood blend seamlessly, revealing a depth that’s both warm and charismatic. As it settles, smooth amber and musk wrap the senses in a comforting yet powerful trail that lingers with quiet strength. Every note reflects a man who leads with style and substance. This captivating creation draws its inspiration from the iconic David Beckham fragrance, bringing its magnetic charm to life in a modern, confident form.",
    pdTitle: "Aliora — Crave",
    Tnotes: "Sichuan Pepper, Ginger and Citruses",
    Mnotes: "JCashmere Wood, Leather and Rosemary",
    Bnotes: "Mahogany, Musk and Patchouli",
    longevity: "Longevity : Up to 7–9 hours",
    id: 9,
  },
  {
    img: "img/10.webp",
    imgCh02: "img/10-2.webp",
    imgCh03: "img/10-3.webp",
    name: "The Milionaire",
    price: "PKR 2450.00",
    price30: "PKR 1750.00",

    subtitle: "Where luxury meets irresistible power",
    subDescription:
      "The Millionaire embodies the spirit of success and desire. With its blend of spicy warmth and golden sweetness, it’s a fragrance that defines confidence, ambition, and timeless allure — made for those who dare to stand out. 30ml Bottle price is 1650.00 pkr",
    forGender: "FOR MEN",

    description:
      "The Millionaire is the scent of ambition — bold, luxurious, and unapologetically magnetic. It opens with a dazzling fusion of blood mandarin and peppermint, sparking an instant rush of energy and charm. The heart reveals spicy cinnamon and rose absolute, creating a rich and captivating contrast that speaks of confidence and charisma. As it settles, the warmth of amber, leather, and patchouli leaves a trail of golden sophistication that lingers long after you’ve left the room. Every note tells the story of power wrapped in elegance. This commanding creation draws its inspiration from the legendary Paco Rabanne One Million, reimagining its opulent spirit in a modern, millionaire-worthy expression.",
    pdTitle: "Aliora — The Milionaire",
    Tnotes: "Hyacinth, Ylang-Ylang, Galbanum, Raspberry, Peach and Apricot",
    Mnotes: "Jasmine and Rose",
    Bnotes: "Powdery Notes, Musk, Sandalwood, Amber and Cedar.",
    longevity: "Longevity : Up to 6–8 hours",
    id: 10,
  },
];

const productContainerMen = document.querySelector(".container-men");
const productContainerWomen = document.querySelector(".container-women");
const productContainerTestor = document.querySelector(".container-testor");
console.log(productContainerMen);

allProducts.forEach((product) => {
  let html = `        <div  class="card" data-product-id=${product.id}>
          <img src="${product.img}" alt="Perfume" />
          <div class="card-body">
            <h2>${product.name}</h2>
            <p>${product.subtitle}</p>
            <div class="price"><span class="price-span">from</span> ${product.price30}</div>
            <a href="product.html" class="btn">Order Now</a>
          </div>
        </div>`;
  if (product.forGender == "Testor") {
    productContainerTestor.insertAdjacentHTML("beforeend", html);
  } else if (product.forGender == "FOR MEN") {
    productContainerMen.insertAdjacentHTML("beforeend", html);
  } else if (product.forGender == "FOR WOMEN") {
    productContainerWomen.insertAdjacentHTML("beforeend", html);
  }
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
  publicKey: "5OOgEEOakxzyeqWYS",
});

(function () {
  // https://dashboard.emailjs.com/admin/account
  emailjs.init({
    publicKey: "5OOgEEOakxzyeqWYS",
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

const productSection = document.querySelector(".section-product");

const body = document.querySelector("body");
const mainImg = document.getElementById("main-img");
const productName = document.querySelector(".product-name");
const productSubtitle = document.querySelector(".product-subtitle");
const productPrice = document.querySelector(".product-price");
const imgchange01 = document.querySelector(".img01");
const imgchange02 = document.querySelector(".img02");
const imgchange03 = document.querySelector(".img03");
const pdTitle = document.querySelector(".pd-title");
const subDescription = document.querySelector(".pd-sub");
const description = document.querySelector(".pd-paragraph");
const topNote = document.querySelector(".top-note");
const baseNote = document.querySelector(".base-note");
const midNote = document.querySelector(".middle-note");
const forGen = document.querySelector(".product-customer-gender");
const productSizeBtn = document.querySelectorAll(".product-size-btn");
const productSizeBtn50 = document.querySelector(".btn-50ml");
const productSizeBtn30 = document.querySelector(".btn-30ml");
const longevity = document.querySelector(".longevity");

console.log(mainImg);
const display = function (data) {
  // for testor
  if (data.forGender === "Testor") {
    productSizeBtn.forEach((btn) => btn.classList.add("hidden"));
  }
  // set image
  mainImg.src = data.img;
  imgchange01.src = data.img;
  imgchange02.src = data.imgCh02;
  imgchange03.src = data.imgCh03;
  // set name
  productName.textContent = data.name;
  // set subtitle
  productSubtitle.textContent = data.subtitle;
  // set price
  productPrice.textContent = data.price;
  let setPrice = function (e) {
    if (e.target.classList.contains("btn-30ml")) {
      productPrice.textContent = data.price30;
      console.log(e.target);
      e.target.classList.add("active-size-btn");
      mainImg.src = data.imgCh03;

      productSizeBtn50.classList.remove("active-size-btn");
    } else {
      productPrice.textContent = data.price;
      e.target.classList.add("active-size-btn");
      productSizeBtn30.classList.remove("active-size-btn");
      mainImg.src = data.img;
    }
  };
  // price according to product

  productSizeBtn.forEach((btn) => btn.addEventListener("click", setPrice));

  // descirption title
  pdTitle.textContent = data.pdTitle;
  // setgender
  forGen.textContent = data.forGender;
  // set desciption
  subDescription.textContent = data.subDescription;
  description.textContent = data.description;
  // setNotes
  topNote.textContent = data.Tnotes;
  midNote.textContent = data.Mnotes;
  baseNote.textContent = data.Bnotes;
  // set longevity
  longevity.textContent = data.longevity;
};

// changeImage
const imgChangeOnClick = function (data, e) {
  if (e.target.classList.contains("img-change"))
    document.getElementById("main-img").src = e.target.src;
  if (e.target.classList.contains("img03")) {
    productSizeBtn50.classList.remove("active-size-btn");
    productPrice.textContent = data.price30;
    productSizeBtn30.classList.add("active-size-btn");
  } else {
    productSizeBtn50.classList.add("active-size-btn");
    productPrice.textContent = data.price;
    productSizeBtn30.classList.remove("active-size-btn");
  }
};
const imgBtnContainer = document.querySelector(".btn-container");

// Get the query parameter from the URL
document.addEventListener("DOMContentLoaded", () => {
  const productData = sessionStorage.getItem("product");
  if (productData) {
    const product = JSON.parse(productData);

    // Use the product data to populate the page
    const img = document.querySelector(".img1");
    // img.src = product.img;
    display(product);

    //
    // changeImage

    imgBtnContainer.addEventListener(
      "click",
      imgChangeOnClick.bind(null, product)
    );
  } else {
    console.log("No product data found!");
  }
});

//
//
//  // / / // / / / // / / / // / / // /

// dropdown
document.addEventListener("DOMContentLoaded", () => {
  const dropBtn = document.querySelectorAll(".dropbtn");
  const dropDownDescription = document.querySelector(".drop-down-description");
  const dropDownShipingInfo = document.querySelector(
    ".drop-down-Shipping-info"
  );

  dropBtn.forEach((btn) =>
    btn.addEventListener("click", (e) => {
      console.log("click");
      if (e.target.classList.contains("description-btn")) {
        dropDownDescription.classList.toggle("show");
      } else if (e.target.classList.contains("shipping-btn")) {
        dropDownShipingInfo.classList.toggle("show");
      }
    })
  );

  // Close dropdown when clicking outside
  window.addEventListener("click", (event) => {
    if (!event.target.matches(".dropbtn")) {
      if (
        dropDownDescription.classList.contains("show") ||
        dropDownShipingInfo.classList.contains("show")
      ) {
        dropDownDescription.classList.remove("show");
        dropDownShipingInfo.classList.remove("show");
      }
    }
  });
});

// const productSection = document.querySelector(".section-product");

// const body = document.querySelector("body");

// const display = function (data) {
//   const html = `<div class="product-images">
//           <img class="product-img" src="${data.img}" alt="product" />
//         </div>

//         <div class="product-details">
//           <p class="name">${data.name}</p>
//           <p class="price">Rs/- ${data.price}</p>

//           <a href="${data.darazLink}"> <button class="order-btn">Order Now!</button></a>
//           <p class="product-info-heading">Product info</p>

//           <div class="size-container">
//             <label class="size-label">Size Available </label>
//             <span class="size-int">Int</span>
//             <div class="size-options">
//               <button class="size-btn">S</button>
//               <button class="size-btn">M</button>
//               <button class="size-btn">L</button>
//               <button class="size-btn">XL</button>
//             </div>
//           </div>

//           <div class="info">
//             <div class="product-info-title">
//               <ul class="items">
//                 <li class="item">Fabric type</li>
//                 <li class="item">Color</li>
//                 <li class="item">Orign</li>
//               </ul>
//             </div>

//             <div class="product-info-detail">
//               <ul class="items">

//               </ul>
//             </div>
//           </div>

//           <p class=""></p>
//           <p class="description">
//             <b>Description:</b> ${data.description}
//           </p>
//         </div>`;
//   console.log("done");
//   productSection.insertAdjacentHTML("beforeend", html);
// };

// // Get the query parameter from the URL
// document.addEventListener("DOMContentLoaded", () => {
//   const productData = sessionStorage.getItem("product");
//   if (productData) {
//     const product = JSON.parse(productData);
//     console.log("Received Product:", product);
//     console.log(product.img);
//     // Use the product data to populate the page
//     const img = document.querySelector(".img1");
//     img.src = product.img;
//     display(product);
//   } else {
//     console.log("No product data found!");
//   }
// });
//
//
//
//  // / / // / / / // / / / // / / // /
// changeImage
const imgBtnContainer = document.querySelector(".btn-container");
imgBtnContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("img-change"))
    document.getElementById("main-img").src = e.target.src;
  console.log(e);
  console.log(e.src);
});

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

"use strict";

const products = [
  {
    image: {
      thumbnail: "./images/image-waffle-thumbnail.jpg",
      mobile: "./images/image-waffle-mobile.jpg",
      tablet: "./images/image-waffle-tablet.jpg",
      desktop: "./images/image-waffle-desktop.jpg",
    },
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
    id: 1,
  },
  {
    image: {
      thumbnail: "./images/image-creme-brulee-thumbnail.jpg",
      mobile: "./images/image-creme-brulee-mobile.jpg",
      tablet: "./images/image-creme-brulee-tablet.jpg",
      desktop: "./images/image-creme-brulee-desktop.jpg",
    },
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
    id: 2,
  },
  {
    image: {
      thumbnail: "./images/image-macaron-thumbnail.jpg",
      mobile: "./images/image-macaron-mobile.jpg",
      tablet: "./images/image-macaron-tablet.jpg",
      desktop: "./images/image-macaron-desktop.jpg",
    },
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
    id: 3,
  },
  {
    image: {
      thumbnail: "./images/image-tiramisu-thumbnail.jpg",
      mobile: "./images/image-tiramisu-mobile.jpg",
      tablet: "./images/image-tiramisu-tablet.jpg",
      desktop: "./images/image-tiramisu-desktop.jpg",
    },
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
    id: 4,
  },
  {
    image: {
      thumbnail: "./images/image-baklava-thumbnail.jpg",
      mobile: "./images/image-baklava-mobile.jpg",
      tablet: "./images/image-baklava-tablet.jpg",
      desktop: "./images/image-baklava-desktop.jpg",
    },
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
    id: 5,
  },
  {
    image: {
      thumbnail: "./images/image-meringue-thumbnail.jpg",
      mobile: "./images/image-meringue-mobile.jpg",
      tablet: "./images/image-meringue-tablet.jpg",
      desktop: "./images/image-meringue-desktop.jpg",
    },
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
    id: 6,
  },
  {
    image: {
      thumbnail: "./images/image-cake-thumbnail.jpg",
      mobile: "./images/image-cake-mobile.jpg",
      tablet: "./images/image-cake-tablet.jpg",
      desktop: "./images/image-cake-desktop.jpg",
    },
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
    id: 7,
  },
  {
    image: {
      thumbnail: "./images/image-brownie-thumbnail.jpg",
      mobile: "./images/image-brownie-mobile.jpg",
      tablet: "./images/image-brownie-tablet.jpg",
      desktop: "./images/image-brownie-desktop.jpg",
    },
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
    id: 8,
  },
  {
    image: {
      thumbnail: "./images/image-panna-cotta-thumbnail.jpg",
      mobile: "./images/image-panna-cotta-mobile.jpg",
      tablet: "./images/image-panna-cotta-tablet.jpg",
      desktop: "./images/image-panna-cotta-desktop.jpg",
    },
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
    id: 9,
  },
];

const productPreview = document.querySelector(".product__preview");
const yourCartImg = document.querySelector(".yourcartimg");
const yourCartText = document.querySelector(".cart__count");
const fillCart = document.querySelector(".fill__cart");
const orderTotal = document.querySelector(".order-total");
const neutral = document.querySelector(".neutral__section");
const confirmBtn = document.querySelector(".confirmorderbtn");
const startNewContent = document.querySelector(".startnewcontent");
const startNewBtn = document.querySelector(".startneworder__btn");
const grandTotalOne = document.querySelector(".grandtotal__one__value");
const startNew = document.querySelector(".startpreviewcontent");
const grandTotalTwo = document.querySelector(".grandtotal");
const overlay = document.querySelector(".overlay");

let view = "";
let cartContinue = "";
let confirmed = "";
products.forEach((products, index) => {
  view += `<div class="product__cart-${products.id} relative">
            <div class="product__image relative mt-6 w-full mb-6">
              <img
                src="${products.image.mobile}"
                alt=""
                class="md:hidden rounded-xl"
              />
              <img
                src="${products.image.mobile}"
                alt=""
                class="hidden md:block mt-6 rounded-xl w-full"
              />
              <!-- Add to cart button -->
              <button
                class="add__to__cart-${products.id} py-2 text-rose900 text-sm w-[126px] md:w-2/3 font-redhat font-semibold bg-white flex flex-row-reverse items-center justify-center rounded-full absolute left-1/2 -translate-x-1/2 -bottom-4 gap-2"
              >
                Add to cart
                <img src="images/icon-add-to-cart.svg" alt="" class="w-4" />
              </button>
              <div
                class="product__sum-${products.id} flex flex-row bg-red justify-between gap-6 absolute left-1/2 -translate-x-1/2 -bottom-4 rounded-full py-2 px-4 md:w-2/3 hidden"
              >
                <img
                  src="images/icon-decrement-quantity.svg"
                  alt=""
                  class="decrement-${products.id} p-1 w-5 h-5 border rounded-full cursor-pointer"
                />
                <p class="product-count-${products.id} text-rose50">1</p>
                <img
                  src="images/icon-increment-quantity.svg"
                  alt=""
                  class="increment-${products.id} p-1 w-5 h-5 border rounded-full cursor-pointer"
                />
              </div>
            </div>
            <p
              class="product__category-${products.id} text-sm font-redhat font-semibold text-rose300 mt-4"
            >
               ${products.category}
            </p>
            <h3
              class="product__name-${products.id} text-lg text-rose900 font-semibold font-redhat"
            >
             ${products.name}
            </h3>
            <p
              class="product__price-${products.id} text-red text-lg font-redhat font-semibold"
            >
              $${products.price.toFixed(2)}
            </p>
          </div>
 `;

  cartContinue += ` <div class="confirm__order__preview-${products.id} bg-rose50 p-4 mt-4 rounded-lg hidden">
              <div class="flex gap-4 items-center justify-between">
                <img
                  src="${products.image.thumbnail}"
                  alt=""
                  class="w-10"
                />
                <div class="flex flex-col justify-center">
                  <p
                    class="cartproduct__name-${products.id} items-center font-redhat font-semibold text-rose900"
                  >
                    ${products.name}
                  </p>

                  <div class="relative">
                    <p class="text-sm text-red font-bold">
                      <span
                        class="cartproduct__qty-${products.id} cursor-pointer"
                        >1</span
                      >x
                      @$<span
                        class="cartproduct__rate-${products.id} text-rose500 font-normal cursor-pointer"
                        > ${products.price.toFixed(2)}</span
                      >
                      $ <span
                        class="cartproduct__total-${products.id} text-rose500 font-semibold cursor-pointer"
                        >${products.price.toFixed(2)}</span
                      >
                    </p>
                  </div>
                </div>
                <img
                  src="images/icon-remove-item.svg"
                  alt=""
                  class="removeicon-${products.id} border rounded-full border-rose500 p-0.5 mr-auto"
                />
              </div>
            </div>
 `;

  confirmed += `<div
          class="start__new-${products.id} bg-rose50 p-4 mt-4 rounded-lg w-full max-h-[300px] overflow-y-auto hidden"
        >
          <div class="start__content flex gap-4 items-center">
            <img src="${products.image.thumbnail}" alt="" class="rounded-xl"/>
            <div class="flex flex-col gap-4 justify-center">
              <p
                class="productsname-${products.id} items-center font-redhat font-semibold text-rose900"
              >
                ${products.name}
              </p>

              <div class="relative">
                <p
                  class="productscalc-${products.id} text-sm text-red font-bold"
                >
                  <span class="quantity-${products.id} cursor-pointer">1</span>x
                  $<span
                    class="rate-${products.id} text-rose500 font-normal cursor-pointer"
                    >${products.price}</span
                  >
                  $<span
                    class="productpricetotal-${products.id} text-rose500 font-semibold cursor-pointer"
                    >${products.price}</span
                  >
                </p>
              </div>
            </div>
            <div
              class="pricetotal-${products.id} text-rose500 font-semibold cursor-pointer ml-32"
            >
             $${products.price.toFixed(2)}
            </div>
            <hr class="items-center py-2 border-b" />
          </div>
        </div>
 `;
});
productPreview.innerHTML = view;
fillCart.innerHTML = cartContinue;
startNew.innerHTML = confirmed;
let grandTotalValue = 0;

function handleItems(item) {
  const addToCartBtn = document.querySelector(`.add__to__cart-${item.id}`);
  const productCartBtn = document.querySelector(`.product__sum-${item.id}`);
  const decrement = document.querySelector(`.decrement-${item.id}`);
  const increment = document.querySelector(`.increment-${item.id}`);
  const productCount = document.querySelector(`.product-count-${item.id}`);
  const cartProductQty = document.querySelector(`.cartproduct__qty-${item.id}`);
  const cartDisplay = document.querySelector(
    `.confirm__order__preview-${item.id}`,
  );
  const cartProductRate = document.querySelector(
    `.cartproduct__rate-${item.id}`,
  );
  const cartProductTotal = document.querySelector(
    `.cartproduct__total-${item.id}`,
  );

  const quantity = document.querySelector(`.quantity-${item.id}`);
  const rate = document.querySelector(`.rate-${item.id}`);
  const productTotal = document.querySelector(`.productpricetotal-${item.id}`);
  const priceTotal = document.querySelector(`.pricetotal-${item.id}`);
  const confirmOrderView = document.querySelector(`.start__new-${item.id}`);
  const removeIcon = document.querySelector(`.removeicon-${item.id}`);

  let qty = 0;
  function updateProductTotal(prevQty) {
    let prevTotal = prevQty * item.price;
    let newTotal = qty * item.price;
    cartProductTotal.textContent = newTotal.toFixed(2);
    priceTotal.textContent = `$${newTotal.toFixed(2)}`;
    productTotal.textContent = `$${newTotal.toFixed(2)}`;
    rate.textContent = `$${item.price.toFixed(2)}`;

    grandTotalValue += newTotal - prevTotal;
    grandTotalOne.textContent = `$${grandTotalValue.toFixed(2)}`;
    grandTotalTwo.textContent = `$${grandTotalValue.toFixed(2)}`;
  }

  function updateCartCount(change) {
    let current = Number(yourCartText.textContent);
    yourCartText.textContent = current + change;
    cartProductQty.textContent = qty;
    quantity.textContent = qty;
  }

  // function toggle

  addToCartBtn.addEventListener("click", function () {
    addToCartBtn.classList.add("hidden");
    productCartBtn.classList.remove("hidden");
    confirmOrderView.classList.remove("hidden");
    orderTotal.classList.remove("hidden");
    confirmBtn.classList.remove("hidden");
    neutral.classList.remove("hidden");
    yourCartImg.classList.add("hidden");
    const prevQty = 0;
    qty = 1;

    productCount.textContent = qty;
    cartProductQty.textContent = qty;
    quantity.textContent = qty;
    cartDisplay.classList.remove("hidden");
    updateProductTotal(prevQty);
    updateCartCount(1);
  });

  increment.addEventListener("click", function () {
    const prevQty = qty;
    qty++;
    productCount.textContent = qty;
    updateProductTotal(prevQty);
    updateCartCount(1);
  });

  decrement.addEventListener("click", function () {
    const prevQty = qty;
    qty--;
    productCount.textContent = qty;
    updateCartCount(-1);
    updateProductTotal(prevQty);
    if (qty < 1) {
      addToCartBtn.classList.remove("hidden");
      productCartBtn.classList.add("hidden");
      cartDisplay.classList.add("hidden");
      confirmOrderView.classList.add("hidden");
      if (Number(yourCartText.textContent) === 0) {
        yourCartImg.classList.remove("hidden");
        orderTotal.classList.add("hidden");
        neutral.classList.add("hidden");
        confirmBtn.classList.add("hidden");
      }
    }
  });

  removeIcon.addEventListener("click", function () {
    cartDisplay.classList.add("hidden");
    confirmOrderView.classList.add("hidden");

    const prevQty = qty;
    qty = 0;
    addToCartBtn.classList.remove("hidden");
    productCartBtn.classList.add("hidden");

    updateCartCount(-prevQty);
    updateProductTotal(prevQty);

    if (Number(yourCartText.textContent) === 0) {
      orderTotal.classList.add("hidden");
      yourCartImg.classList.remove("hidden");
      confirmBtn.classList.add("hidden");
      neutral.classList.add("hidden");
    }
  });

  function resetAll() {
    grandTotalValue = 0;
    yourCartText.textContent = "0";
    grandTotalOne.textContent = `$0.00`;
    grandTotalTwo.textContent = `$0.00`;
    orderTotal.classList.add("hidden");
    neutral.classList.add("hidden");
    yourCartImg.classList.remove("hidden");
    addToCartBtn.classList.remove("hidden");
    productCartBtn.classList.add("hidden");
    confirmOrderView.classList.add("hidden");
    cartDisplay.classList.add("hidden");
    productCount.textContent = "1";
    cartProductQty.textContent = "1";
    quantity.textContent = "1";

    cartProductTotal.textContent = item.price.toFixed(2);
    productTotal.textContent = `$${item.price.toFixed(2)}`;
    priceTotal.textContent = `$${item.price.toFixed(2)}`;
  }

  startNewBtn.addEventListener("click", function () {
    startNewContent.classList.add("hidden");
    overlay.classList.add("hidden");
    body.classList.remove("overflow-hidden");

    resetAll();
  });
}

products.forEach((item) => handleItems(item));
const body = document.querySelector("body");

confirmBtn.addEventListener("click", function () {
  startNewContent.classList.remove("hidden");
  overlay.classList.remove("hidden");
  body.classList.add("overflow-hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function openCart() {
  document.querySelector(".cart").classList.add("active");
}
function closeCart() {
  document.querySelector(".cart").classList.remove("active");
}

// add items to cart

// collect all items from fetch
let items;

if (localStorage.getItem("products_items") == null) {
  localStorage.setItem("products_items", JSON.stringify([]));
}

let itemsInCart = document.querySelector(".items-in-cart");
let products_items = JSON.parse(localStorage.getItem("products_items"));
// create a function to add items to cart

function addToCart(id, btn) {
  products_items.push(items[id]);
  localStorage.setItem("products_items", JSON.stringify(products_items));

  btn.classList.add("active");
  getItems();
  countItems();
  showTotalPrice();
}
// show all items at Cart
let total_price = 0;
function getItems() {
  total_price = 0;

  let itemsCheckout = document.querySelector(".items-checkout");

  itemsInCart.innerHTML = "";
  products_items.forEach((item) => {
    itemsInCart.innerHTML += `
        <div class="cart-item">
                <img src=${item.img} alt="product">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price-item"> price $${item.price}</p>
                </div>
                <button class="delete-item" onclick="deleteItem(${item.id})"><i class="fa-solid fa-trash-can"></i></button>
                </div>
                `;
    total_price += +`${item.price}`;
  });

  if (itemsCheckout) {
    itemsCheckout.innerHTML = "";
    products_items.forEach((item) => {
      itemsCheckout.innerHTML += `
                   <div class="item-cart">
                <img src="${item.img}" alt="img">
                <div class="content">
                    <h4>${item.name}</h4>
                    <p class="price-cart">price : <span>$ ${item.price}</span></p>
                </div>
            </div>   
                `;
    });
  }

  showTotalPrice();
}

// delete item  from cart
function deleteItem(id) {
  // شيل المنتج من السلة

  // زرار المنتج الأصلي
  let btn = document.querySelector(`[data-id="${id}"]`);

  products_items = products_items.filter((item) => {
    return item.id != id;
  });

  let btns = document.querySelectorAll(".fa-cart-shopping");
  btns.forEach((btn) => {
    if (btn.dataset.id == id) {
      btn.classList.remove("active");
    }
  });
  localStorage.setItem("products_items", JSON.stringify(products_items));
  // showTotalPrice();
  // countItems();



  getItems();
  // showTotalPrice();
  countItems();
}
getItems();
countItems();
showTotalPrice();
function countItems() {
  let counts = document.querySelectorAll(".count-items");
  counts.forEach((count) => {
    count.innerHTML = products_items.length;
  });
}

function showTotalPrice() {
  let price = document.querySelector(".price-cart-header");
  let checkoutprice = document.querySelector(".total-checkout");

  price.innerHTML = `$${total_price}`;
  document.querySelector(".price-subtotal").innerHTML = `$${total_price}`;
  if (checkoutprice) {
    checkoutprice.innerHTML = `$ ${total_price}`;
  }
}

// back to up
let backToUp = document.querySelector(".back");
backToUp.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// get full year
let year = document.querySelector(".year");
year.innerHTML = new Date().getFullYear();

// open and close the side mneu Bar

let mneu = document.querySelector("#menu");
let overLayer = document.querySelector(".over-layer");
function closeMenu() {
  mneu.classList.remove("active");
  overLayer.classList.remove("active");
}
function openSideMneu() {
  mneu.classList.add("active");
  overLayer.classList.add("active");
}

//change the photo
function changePhoto() {
  let imgs = document.querySelectorAll(".sm-imgs img");
  imgs.forEach((img) => {
    img.addEventListener("click", () => {
      document.querySelector(".big-img img").src = img.src;
    });
  });
}
changePhoto();

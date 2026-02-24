// get all data from json file


let products = document.querySelector(".products");
let otherProducts = document.querySelector(".other-product");

fetch("./js/items.json")
  .then((response) => response.json())
  .then((data) => {
     items = data
    
    data.map(function (data,index) {
      products.innerHTML += `
         <div class="product swiper-slide">
                        ${data.old_price ? `<span class="sale-present">% ${Math.floor((data.old_price - data.price)/(data.old_price)*100)}</span>` : ""} 
                        <div class="icons-shipping">
                            <i class="fa-solid fa-cart-shopping" onclick="addToCart(${index},this)" data-id=${data.id}></i>
                            <i class="fa-solid fa-heart"></i>
                            <i class="fa-solid fa-share"></i>
                        </div>
                        <div class="img-product">
                            <img src=${data.img} alt="product">
                            <img class="img-hover" src=${data.img_hover} alt= ${data.name}>
                        </div>
                        <h3 class="name-product"><a href="#">${data.name}</a></h3>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <div class="price">
                            <p><span>$ ${data.price}</span></p>
                            <p class="old-price"> ${data.old_price ? `$ ${data.old_price}` : ""}</p>
                        </div>
                    </div>

    `;

        if(otherProducts !=null){
               otherProducts.innerHTML += `
         <div class="product swiper-slide">
                        <div class="icons-shipping">
                            <i class="fa-solid fa-cart-shopping" onclick="addToCart(${data.id},this)" data-id=${data.id}></i>
                            <i class="fa-solid fa-heart"></i>
                            <i class="fa-solid fa-share"></i>
                        </div>
                        <div class="img-product">
                            <img src=${data.img} alt="product">
                            <img class="img-hover" src=${data.img_hover} alt= ${data.name}>
                        </div>
                        <h3 class="name-product"><a href="#">${data.name}</a></h3>
                        <div class="stars">
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                            <i class="fa-solid fa-star"></i>
                        </div>
                        <div class="price">
                            <p><span>$ ${data.price}</span></p>
                        </div>
                    </div>

    `;
        }
      

    
    });
  });
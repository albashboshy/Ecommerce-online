//  swiper slider-bar
var swiper = new Swiper(".slide-swp", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
  autoplay: {
    delay: 2500,
  },
  loop: true,

});

var swiper = new Swiper(".sale-section", {
  pagination: {
    el: ".swiper-pagination",
    dynamicBullets: true,
    clickable: true,
  },
  slidesPerView: 5,
  spaceBetween: 25,
  autoplay: {
    delay: 2900,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  loop: true,
  breakpoints: {
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    320: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
  },

});

// products section two 
var swiper = new Swiper(".product-swip", {
  
  slidesPerView: 5,
  spaceBetween: 25,
  autoplay: {
    delay:2000
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  loop: true,
  breakpoints: {
    1024: {
      slidesPerView: 4,
   
    },
    768: {
      slidesPerView: 3,
    
    },
    640: {
      slidesPerView: 2,
 
    },
    320: {
      slidesPerView: 1,
      
    },
  }
});
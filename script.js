new Swiper('.slide', {
  
  loop: true,
 spaceBetween: 10,


  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },


  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints:{
    0:{
      slidesPerView: 1
    },
    682:{
      slidesPerView: 2
    },
    1024:{
      slidesPerView: 4
    },
  },

});

new Swiper('.reviews', {
  
  loop: true,
 spaceBetween: 10,


  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },


  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },


});
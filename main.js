var preloader = document.getElementsByClassName("preloader")[0];
var header = document.getElementsByClassName("header")[0];

var offers = document.getElementsByClassName("offers__item");
window.onload = function () {

    setTimeout(function () {
        preloader.style.transition = "opacity 300ms"
        preloader.style.opacity = 0;

        setTimeout(function () {
            preloader.style.display = "none"

        }, 400)
    }, 1000)
}
    window.addEventListener("load", function () {
    const heroContent = document.querySelector(".hero__content");
    const items = document.querySelectorAll(".slide-item");

    heroContent.classList.add("animate");

    items.forEach((item) => {
    item.style.animationPlayState = "running";
            });
});

window.onscroll = function () {
    if (scrollY >= 450) {
        header.classList.add("fixed-bar");
        offers[0].style.animation = "fadeInUp 1.5s forwards"
        offers[1].style.animation = "fadeInUp 1.5s .4s forwards"
        offers[2].style.animation = "fadeInUp 1.5s .8s forwards"

    }
    else {
        header.classList.remove("fixed-bar")
    }
}


var reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", function () {
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
});

 const reviews = document.querySelectorAll(".review");
  let index = 0;

  function showReview(i) {
    reviews.forEach((r, idx) => {
      r.classList.remove("active");
    });
    reviews[i].classList.add("active");
  }

  showReview(index);

  setInterval(() => {
    index = (index + 1) % reviews.length;
    showReview(index);
  }, 5000);
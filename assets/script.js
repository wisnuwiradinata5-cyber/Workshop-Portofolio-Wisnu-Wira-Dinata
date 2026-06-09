const navbar = document.getElementById("main-navbar");
const toTop = document.getElementById("to-top");

window.onscroll = function () {
  if (window.pageYOffset > 50) {
    // Sudah scroll lebih dari 50px
    navbar.classList.add("navbar-fixed");
    navbar.classList.remove("bg-transparent");
    toTop.style.display = "flex";
  } else {
    // Masih di atas (scroll < 50px)
    navbar.classList.remove("navbar-fixed");
    navbar.classList.add("bg-transparent");
    toTop.style.display = "none";
  }
};

window.addEventListener("scroll", function () {
  const navbar = document.getElementById("main-navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("bg-white", "shadow-sm");
  } else {
    navbar.classList.remove("bg-white", "shadow-sm");
  }
});

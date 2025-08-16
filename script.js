
document.addEventListener("DOMContentLoaded", function () {
    const menuBtn = document.querySelector(".menu-btn button");
    const menuIcon = menuBtn.querySelector("i");
    const sideMenu = document.querySelector(".side-menu");
    const overlay = document.querySelector(".overlay");

    menuBtn.addEventListener("click", function () {
        const isOpen = sideMenu.classList.toggle("active");
        overlay.classList.toggle("active");

    
    });
});
const toggleBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

  });
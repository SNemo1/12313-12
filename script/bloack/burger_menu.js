const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});


document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = document.querySelectorAll(".header__nav-dropdown");

  dropdowns.forEach(drop => {
    const link = drop.querySelector("a"); 
    link.addEventListener("click", (e) => {
      e.preventDefault(); 
      drop.classList.toggle("active"); 
    });
  });
});

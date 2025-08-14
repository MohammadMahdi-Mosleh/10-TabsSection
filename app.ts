///// VARIABLES /////
const panelSide = document.querySelector(".panel-side") as HTMLElement;
const tabs = document.querySelectorAll(".tab") as NodeListOf<HTMLSpanElement>;
const contents = document.querySelectorAll(".content") as NodeListOf<HTMLElement> ;
const imageSide = document.querySelector(".image-side") as HTMLElement;

panelSide.addEventListener("click", function (e) {
  const target = e.target as HTMLElement;
  const id = target.dataset.id;

  tabs.forEach(function (tab) {
    tab.classList.remove("active");
  });

  target.classList.add("active");

  contents.forEach(function(content) {
    content.classList.remove("active");
  });

  
});

///// VARIABLES /////
var panelSide = document.querySelector(".panel-side");
var tabs = document.querySelectorAll(".tabs");
var contents = document.querySelectorAll(".content");
var imageSide = document.querySelector(".image-side");
panelSide.addEventListener("click", function (e) {
  var targetEl = e.target;
  var idEl = targetEl.dataset.id;
  if (idEl) {
    tabs.forEach(function (tab) {
      tab.classList.remove("active");
    });
    targetEl.classList.add("active");
    contents.forEach(function (content) {
      content.classList.remove("active");
    });
    var activeContent = document.getElementById(idEl);
    activeContent.classList.add("active");
  }
});

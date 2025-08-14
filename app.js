"use strict";
///// VARIABLES /////
const panelSide = document.querySelector(".panel-side");
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");
const imageSide = document.querySelector(".image-side");
panelSide.addEventListener("click", function (e) {
    const target = e.target;
    const id = target.dataset.id;
    tabs.forEach(function (tab) {
        tab.classList.remove("active");
    });
    target.classList.add("active");
    contents.forEach(function (content) {
        content.classList.remove("active");
    });
});

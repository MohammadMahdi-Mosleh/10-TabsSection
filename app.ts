///// VARIABLES /////
const panelSide = document.querySelector(".panel-side") as HTMLElement;
const tabs = document.querySelectorAll(".tabs") as NodeListOf<HTMLSpanElement>;
const contents = document.querySelectorAll(
  ".content"
) as NodeListOf<HTMLElement>;
const imageSide = document.querySelector(".image-side") as HTMLElement;

panelSide.addEventListener("click", function (e) {
  const targetEl = e.target as HTMLElement;
  const idEl = targetEl.dataset.id;

  if (idEl) {
    tabs.forEach((tab) => {
      tab.classList.remove("active");
    });
    targetEl.classList.add("active");

    contents.forEach((content) => {
      content.classList.remove("active");
    });
    const activeContent = document.getElementById(idEl) as HTMLElement;
    activeContent.classList.add("active");
  }
});

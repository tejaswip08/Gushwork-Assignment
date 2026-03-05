// STICKY HEADER

let header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// IMAGE CAROUSEL

let images = document.querySelectorAll(".carousel-images img");
let index = 0;

function showImage(i) {
  images.forEach((img) => img.classList.remove("active"));
  images[i].classList.add("active");
}

document.querySelector(".next").onclick = () => {
  index++;

  if (index >= images.length) {
    index = 0;
  }

  showImage(index);
};

document.querySelector(".prev").onclick = () => {
  index--;

  if (index < 0) {
    index = images.length - 1;
  }

  showImage(index);
};

// FAQ

let faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    let ans = item.querySelector(".faq-answer");

    ans.style.display = ans.style.display === "block" ? "none" : "block";
  });
});

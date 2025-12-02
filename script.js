const products = [
  {
    img: "images/Product 4.webp",
    brand: "Rihanna",
    name: "Pegasus Eau De Parfum",
    price: "$20.00",
    oldPrice: "$25.00",
    discount: "20%"
  },
  {
    img: "images/Produt 5.webp",
    brand: "Dior",
    name: "Sauvage Eau De Toilette",
    price: "$45.00",
    oldPrice: "$55.00",
    discount: "18%"
  },
  {
    img: "images/Product 2.webp",
    brand: "Gucci",
    name: "Bloom Eau De Parfum",
    price: "$60.00",
    oldPrice: "$75.00",
    discount: "25%"
  }
];

// Elements
const productImg = document.querySelector(".hero-product .product-img");
const productBrand = document.querySelector(".hero-product .brand");
const productName = document.querySelector(".hero-product .product-name");
const productPrice = document.querySelector(".hero-product .price");
const discount = document.querySelector(".hero-product .discount");
const indicators = document.querySelectorAll(".hero-indicators span");

indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    // Remove active from all
    indicators.forEach(dot => dot.classList.remove("active"));
    indicator.classList.add("active");

    // Update product content
    const p = products[index];
    productImg.src = p.img;
    productBrand.textContent = p.brand;
    productName.textContent = p.name;
    productPrice.innerHTML = `${p.price} <span class="old-price">${p.oldPrice}</span>`;
    discount.textContent = p.discount;
  });
});

const track = document.querySelector('.slider-track');
const nextBtn = document.querySelector('.slider-btn.next');
const prevBtn = document.querySelector('.slider-btn.prev');
let cards = document.querySelectorAll('.product-card');

const cardGap = 20; // same as CSS gap
let cardWidth = cards[0].offsetWidth + cardGap;

// Clone first and last cards for infinite effect
cards[0].parentNode.appendChild(cards[0].cloneNode(true)); // append clone of first card
cards[0].parentNode.insertBefore(cards[cards.length-1].cloneNode(true), cards[0]); // prepend clone of last card

cards = document.querySelectorAll('.product-card'); // update NodeList
let index = 1; // start at first real card
let isTransitioning = false;

// Set initial position
track.style.transform = `translateX(-${cardWidth * index}px)`;

// Update cardWidth on resize
window.addEventListener('resize', () => {
  cardWidth = cards[0].offsetWidth + cardGap;
  track.style.transition = 'none';
  track.style.transform = `translateX(-${cardWidth * index}px)`;
});

// Move to next card
function moveNext() {
  if (isTransitioning) return;
  isTransitioning = true;
  index++;
  track.style.transition = 'transform 0.4s ease';
  track.style.transform = `translateX(-${cardWidth * index}px)`;
}

// Move to previous card
function movePrev() {
  if (isTransitioning) return;
  isTransitioning = true;
  index--;
  track.style.transition = 'transform 0.4s ease';
  track.style.transform = `translateX(-${cardWidth * index}px)`;
}

// After transition, reset for infinite effect
track.addEventListener('transitionend', () => {
  if (index === cards.length - 1) {
    index = 1;
    track.style.transition = 'none';
    track.style.transform = `translateX(-${cardWidth * index}px)`;
  }
  if (index === 0) {
    index = cards.length - 2;
    track.style.transition = 'none';
    track.style.transform = `translateX(-${cardWidth * index}px)`;
  }
  isTransitioning = false;
});

// Button clicks
nextBtn.addEventListener('click', moveNext);
prevBtn.addEventListener('click', movePrev);

// Optional: swipe support for mobile
let isDragging = false;
let startPos = 0;
let moveDiff = 0;

track.addEventListener('mousedown', (e) => {
  isDragging = true;
  startPos = e.clientX;
  track.style.transition = 'none';
});

track.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  moveDiff = e.clientX - startPos;
  track.style.transform = `translateX(${-cardWidth * index + moveDiff}px)`;
});

track.addEventListener('mouseup', () => {
  isDragging = false;
  track.style.transition = 'transform 0.4s ease';
  if (moveDiff < -50) moveNext();
  else if (moveDiff > 50) movePrev();
  else track.style.transform = `translateX(-${cardWidth * index}px)`;
  moveDiff = 0;
});

track.addEventListener('mouseleave', () => {
  if (isDragging) track.dispatchEvent(new Event('mouseup'));
});

track.addEventListener('touchstart', (e) => {
  isDragging = true;
  startPos = e.touches[0].clientX;
  track.style.transition = 'none';
});

track.addEventListener('touchmove', (e) => {
  if (!isDragging) return;
  moveDiff = e.touches[0].clientX - startPos;
  track.style.transform = `translateX(${-cardWidth * index + moveDiff}px)`;
});

track.addEventListener('touchend', () => {
  isDragging = false;
  track.style.transition = 'transform 0.4s ease';
  if (moveDiff < -50) moveNext();
  else if (moveDiff > 50) movePrev();
  else track.style.transform = `translateX(-${cardWidth * index}px)`;
  moveDiff = 0;
});

document.addEventListener("DOMContentLoaded", () => {
  // Select all dropdown <a> links
  const dropdownToggles = document.querySelectorAll(".dropdown > a");

  dropdownToggles.forEach(toggle => {
    const parent = toggle.parentElement;
    const menu = parent.querySelector(".mega-menu, .dropdown-menu, .collections-menu");

    if (menu) {
      toggle.addEventListener("click", (e) => {
        e.preventDefault(); // stop link navigation
        e.stopPropagation(); // stop bubbling

        const isOpen = menu.style.display === "block" || 
                       menu.style.display === "flex" || 
                       menu.style.display === "grid";

        // Close all other dropdowns
        document.querySelectorAll(".mega-menu, .dropdown-menu, .collections-menu").forEach(m => {
          m.style.display = "none";
          m.style.opacity = "0";
          m.style.transform = "translateY(10px)";
        });

        // Toggle this one
        if (!isOpen) {
          if (menu.classList.contains("collections-menu")) menu.style.display = "grid";
          else if (menu.classList.contains("mega-menu")) menu.style.display = "flex";
          else menu.style.display = "block";

          menu.style.opacity = "1";
          menu.style.transform = "translateY(0)";
        }
      });

      // Close menu when mouse leaves it
      menu.addEventListener("mouseleave", () => {
        menu.style.display = "none";
        menu.style.opacity = "0";
        menu.style.transform = "translateY(10px)";
      });
    }
  });

  // Close menus when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dropdown")) {
      document.querySelectorAll(".mega-menu, .dropdown-menu, .collections-menu").forEach(menu => {
        menu.style.display = "none";
        menu.style.opacity = "0";
        menu.style.transform = "translateY(10px)";
      });
    }
  });
});

// USER DROPDOWN TOGGLE
document.addEventListener("DOMContentLoaded", function () {
  const userBtn = document.querySelector(".user-dropdown-toggle");
  const userMenu = document.querySelector(".user-dropdown-menu");
  const userContainer = document.querySelector(".user-dropdown-container");

  userBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    userMenu.style.display = userMenu.style.display === "block" ? "none" : "block";
  });

  document.addEventListener("click", function (e) {
    if (!userContainer.contains(e.target)) {
      userMenu.style.display = "none";
    }
  });
});

// MENU TOGGLE WITH OVERLAY
const menuToggle = document.getElementById("menuToggle");
const navbarleft = document.querySelector(".navbar-left");
const overlay = document.getElementById("overlay");

menuToggle.addEventListener("click", () => {
  navbarleft.classList.toggle("active");
  overlay.classList.toggle("active");
});

overlay.addEventListener("click", () => {
  navbarleft.classList.remove("active");
  overlay.classList.remove("active");
});

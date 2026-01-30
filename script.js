// Mobile menu
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

let menuItems = document.querySelectorAll(".navlinks a");
menuItems.forEach(function (item) {
  item.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });
});

// Footer year
document.getElementById("year").innerText = new Date().getFullYear();

//Theme toggle
let themeBtn = document.getElementById("themeBtn");
let themeIcon = document.getElementById("themeIcon");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeIcon.innerText = "☀️";
  } else {
    document.body.classList.remove("dark");
    themeIcon.innerText = "🌙";
  }
  localStorage.setItem("theme", theme);
}

// Load saved them
let savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  setTheme("dark");
} else {
  setTheme("light");
}

// Toggle theme
themeBtn.addEventListener("click", function () {
  if (document.body.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

// Typing animation
let typingText = document.getElementById("typingText");

let words = ["Frontend Developer", "Learner", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {
  let currentWord = words[wordIndex];

  if (isDeleting === false) {
    typingText.innerText = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typingEffect, 800);
      return;
    }
  } else {
    typingText.innerText = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex++;
      if (wordIndex === words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typingEffect, isDeleting ? 45 : 70);
}

typingEffect();

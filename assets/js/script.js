// SCROLL BAR
window.addEventListener("scroll", () => {
  const maxScroll = document.body.scrollHeight - window.innerHeight;
  const scroll = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  document.getElementById("progress-bar").style.width = scroll + "%";
});

// REVEAL ANIMATIONS
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach((item) => observer.observe(item));

// CURSOR GLOW
const glow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
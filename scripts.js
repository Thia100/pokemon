const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);
const headings = document.querySelectorAll("h2");
headings.forEach((h2) => {
  observer.observe(h2);
});






const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("imgSlideIn");
    }
  });
}, {
    threshold: 0.4
});

const images = document.querySelectorAll(".pokemon-img,section .bio");
images.forEach((element) => {
  imgObserver.observe(element);
});

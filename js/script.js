// Runs on every page. Each part does nothing when its elements are not on the page.

// ---------- Counters: start when they scroll into view ----------
const COUNT_TIME = 2000;

function countUp(el) {
  const target = Number(el.dataset.to);
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / COUNT_TIME, 1);
    el.textContent = Math.round(target * progress).toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    counterObserver.unobserve(entry.target);
    countUp(entry.target);
  });
});
document.querySelectorAll(".count-number").forEach((el) => counterObserver.observe(el));

// ---------- Carousels ----------
const carouselOptions = {
  stagePadding: 10,
  loop: true,
  margin: 10,
  autoplay: true,
  autoplayHoverPause: true,
};

$(".owl-logo").owlCarousel({
  ...carouselOptions,
  autoplayTimeout: 3000,
  responsive: { 0: { items: 3 }, 1000: { items: 6 } },
});

$(".owl-reviews").owlCarousel({
  ...carouselOptions,
  autoplayTimeout: 5000,
  responsive: { 0: { items: 1 }, 1000: { items: 2 } },
});

// ---------- Contact form ----------
const form = document.querySelector("#contactForm");
if (form) setupContactForm(form);

function setupContactForm(form) {
  const alertSec = form.querySelector("#alert-sec");
  const service = form.querySelector("#service");
  const required = ["fname", "lname", "cname", "service", "message"].map((id) => form.querySelector(`#${id}`));

  const isEmpty = (el) => el.value.trim() === "";

  function showMessage(text, color) {
    alertSec.querySelector("small").textContent = text;
    alertSec.style.color = color;
    alertSec.classList.toggle("d-none", !text);
  }

  function markField(el) {
    el.style.borderColor = isEmpty(el) ? "red" : "";
    el.setAttribute("aria-invalid", isEmpty(el));
  }

  form.querySelectorAll(".dropdown-item").forEach((item) => {
    item.onclick = () => {
      service.value = item.textContent.trim();
      service.dispatchEvent(new Event("input"));
    };
  });

  let submitted = false; // errors appear only after the first try

  required.forEach((el) => {
    el.addEventListener("input", () => {
      if (!submitted) return showMessage("");
      markField(el);
      if (!required.some(isEmpty)) showMessage("");
    });
  });

  form.onsubmit = (e) => {
    e.preventDefault();
    submitted = true;
    required.forEach(markField);

    const firstEmpty = required.find(isEmpty);
    if (firstEmpty) {
      showMessage("Please, fill in the required fields", "red");
      firstEmpty.focus();
      return;
    }

    // there is no server behind this form yet
    form.reset();
    submitted = false;
    showMessage("Thank you! This is a demo form, so your message was not sent.", "green");
  };
}

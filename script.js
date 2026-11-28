const portfolioGrid = document.querySelector(".portfolio-grid");
const togglePortfolioBtn = document.querySelector("#toggle-portfolio");

togglePortfolioBtn.addEventListener("click", () => {
  const isOpen = portfolioGrid.classList.toggle("show-all");
  togglePortfolioBtn.textContent = isOpen ? "Show Less ↑" : "Show More ↓";
});

const track = document.querySelector(".slider-track");
const cards = document.querySelectorAll(".testi-card");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");

const VISIBLE = 4; // jumlah kartu yang tampil sekaligus
const GAP = 16; // samakan dengan gap di CSS
let index = 0;

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + GAP;
  track.style.transform = `translateX(-${index * cardWidth}px)`;
  prevBtn.disabled = index === 0;
  nextBtn.disabled = index >= cards.length - VISIBLE;
}

nextBtn.addEventListener("click", () => {
  if (index < cards.length - VISIBLE) {
    index++;
    updateSlider();
  }
});

prevBtn.addEventListener("click", () => {
  if (index > 0) {
    index--;
    updateSlider();
  }
});

window.addEventListener("resize", updateSlider);
updateSlider();

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");

    // tutup semua dulu, supaya hanya satu yang terbuka
    faqItems.forEach((other) => other.classList.remove("open"));

    if (!wasOpen) {
      item.classList.add("open");
    }
  });
});

const form = document.querySelector("#contact-form");

function showError(input, message) {
  const group = input.closest(".form-group");
  group.classList.add("invalid");
  let msg = group.querySelector(".error-msg");
  if (!msg) {
    msg = document.createElement("small");
    msg.className = "error-msg";
    group.appendChild(msg);
  }
  msg.textContent = message;
}

function clearError(input) {
  const group = input.closest(".form-group");
  group.classList.remove("invalid");
  const msg = group.querySelector(".error-msg");
  if (msg) msg.remove();
}

form.addEventListener("submit", (event) => {
  event.preventDefault(); // cegah halaman reload
  let valid = true;

  form.querySelectorAll("input, textarea").forEach((input) => {
    clearError(input);
    const value = input.value.trim();

    if (value === "") {
      showError(input, "Kolom ini wajib diisi.");
      valid = false;
    } else if (input.type === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      showError(input, "Format email belum benar.");
      valid = false;
    }
  });

  if (valid) {
    alert("Pesan terkirim! Terima kasih.");
    form.reset();
  }
});
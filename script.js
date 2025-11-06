document.addEventListener("DOMContentLoaded", () => {
  const rupiahInput = document.getElementById("rupiah");
  const targetSelect = document.getElementById("target");
  const convertBtn = document.getElementById("convertBtn");
  const converted = document.getElementById("converted");
  const targetName = document.getElementById("target-name");
  const navLinks = document.querySelectorAll("nav a");
  const sections = document.querySelectorAll("main section");
  const flyingContainer = document.querySelector(".flying-money-container");

  // Kurs tetap (perkiraan rata-rata)
  const rates = {
    USD: 0.000065,
    EUR: 0.000060,
    JPY: 0.0098,
    GBP: 0.000051,
    AUD: 0.000098,
    SGD: 0.000086,
  };

  const symbols = {
    USD: "$",
    EUR: "€",
    JPY: "¥",
    GBP: "£",
    AUD: "A$",
    SGD: "S$",
  };

  function countUp(element, start, end, duration, symbol) {
    let startTime = null;
    function animate(currentTime) {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = start + (end - start) * progress;
      element.textContent = `${symbol} ${value.toFixed(2)}`;
      if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  function calculateConversion() {
    const rupiah = parseFloat(rupiahInput.value);
    if (isNaN(rupiah) || rupiah <= 0) {
      alert("Masukkan jumlah Rupiah yang valid!");
      return;
    }

    const target = targetSelect.value;
    const rate = rates[target];
    const result = rupiah * rate;
    const symbol = symbols[target] || "";

    targetName.textContent = `${target}`;
    countUp(converted, 0, result, 1000, symbol);
  }

  // Navigasi antar halaman
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = e.target.dataset.section;
      sections.forEach((sec) => sec.classList.remove("active"));
      document.getElementById(sectionId).classList.add("active");
    });
  });

  convertBtn.addEventListener("click", calculateConversion);

  // Animasi uang dolar terbang
  const moneyURL =
    "https://upload.wikimedia.org/wikipedia/commons/6/6a/US_one_dollar_bill%2C_obverse.jpg";

  for (let i = 0; i < 15; i++) {
    const money = document.createElement("img");
    money.src = moneyURL;
    money.classList.add("money");
    money.style.left = Math.random() * 100 + "vw";
    money.style.animationDelay = Math.random() * 10 + "s";
    money.style.width = 50 + Math.random() * 50 + "px";
    flyingContainer.appendChild(money);
  }
});

const $ = (s) => document.querySelector(s);
let lang = "bn",
  i = 0,
  bmi = null;

const words = {
  bn: ["ওজন নিয়ন্ত্রণে", "ডায়াবেটিসে", "পরিবারের যত্নে"],
  en: ["weight", "diabetes", "your family"],
};

function rotate() {
  $("#rotate").textContent = words[lang][i % 3];
}
rotate();
setInterval(() => {
  i++;
  rotate();
}, 2200);

function showResult() {
  if (!bmi) return;
  // Asian-population cut-offs
  const k = bmi < 18.5 ? 0 : bmi < 23 ? 1 : bmi < 27.5 ? 2 : 3;
  const text = {
    bn: ["কম ওজন", "স্বাভাবিক", "বেশি ওজন", "স্থূলতা"],
    en: ["Underweight", "Normal", "Overweight", "Obese"],
  };
  $("#result").textContent = `BMI ${bmi.toFixed(1)}: ${text[lang][k]}`;
}

$("#bmi").addEventListener("submit", (e) => {
  e.preventDefault();
  bmi = $("#kg").value / ($("#cm").value / 100) ** 2;
  showResult();
});

$("#lang").addEventListener("click", () => {
  lang = lang === "bn" ? "en" : "bn";
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.dataset.bn ??= el.textContent;
    el.textContent = el.dataset[lang];
  });
  $("#lang").textContent = lang === "bn" ? "English" : "বাংলা";
  document.documentElement.lang = lang;
  rotate();
  showResult();
});

$("#burger").addEventListener("click", () =>
  $("#menu").classList.toggle("open"),
);
$("#menu").addEventListener("click", () => $("#menu").classList.remove("open"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => e.isIntersecting && e.target.classList.add("show"));
  },
  { threshold: 0.15 },
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

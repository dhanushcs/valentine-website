const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const texts = [
  "Are you sure? 🥺",
  "Think about it 😏",
  "Pakka? 😬",
  "Don’t break my heart 💔",
  "Last chance 😢"
];

let index = 0;

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 300;
  const y = Math.random() * 200;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noBtn.innerText = texts[index];
  index = (index + 1) % texts.length;
});

yesBtn.addEventListener("click", () => {
  window.location.href = "celebrate.html";
});

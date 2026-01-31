const letter = document.getElementById("letter");
const question = document.getElementById("question");
const love = document.getElementById("love");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

letter.addEventListener("click", () => {
  letter.style.display = "none";
  question.classList.remove("hidden");
});

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);

  noBtn.style.position = "absolute";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  question.style.display = "none";
  love.classList.remove("hidden");
});
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart-float");
  heart.innerText = "❤️";

  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 6000);
}

setInterval(createHeart, 500);

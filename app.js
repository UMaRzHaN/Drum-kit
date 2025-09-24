const PlaySound = (e) => {
  const audio = document.querySelector(`audio[data-key="${e.code}"]`);
  const key = document.querySelector(`.key[data-key="${e.code}"]`);

  if (!audio) return;
  audio.currentTime = 0;
  audio.play();
  key.classList.toggle("playing");
  // key.classList.add("playing");
  // key.classList.remove("playing");
};

function removeTransition(e) {
  if (e.propertyName !== "transform") return;
  this.classList.remove("playing");
  console.log(this);
}

const keys = document.querySelectorAll(".key");
keys.forEach((key) => key.addEventListener("transitionend", removeTransition));

window.addEventListener("keydown", PlaySound);

alert("Press shown keys to make some noises");

function startSurprise() {
  document.getElementById("message").style.display = "none";
  document.querySelector("button").style.display = "none";
  document.getElementById("surprise").classList.remove("hidden");

  alert("🎉 Surprise !");
}

function playMusic() {
  document.getElementById("music").play();
}
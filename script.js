
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const openButton = document.getElementById("openInvitation");
const replayButton = document.getElementById("replay");
const music = document.getElementById("backgroundAudio");
const musicButton = document.getElementById("musicControl");
const musicLabel = document.getElementById("musicLabel");
const audioNote = document.getElementById("audioNote");

openButton.addEventListener("click", () => {
  intro.classList.add("opening");

  music.play().catch(() => {
    audioNote.textContent =
      "Background audio is not available yet.";
  });

  setTimeout(() => {
    intro.hidden = true;
    invitation.hidden = false;
  }, 900);
});

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause background audio";
      audioNote.textContent = "";
    } catch {
      audioNote.textContent =
        "Please add the Arabic audio file first.";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play background audio";
  }
});

replayButton.addEventListener("click", () => {
  music.pause();
  music.currentTime = 0;
  musicLabel.textContent = "Play background audio";

  invitation.hidden = true;
  intro.hidden = false;
  intro.classList.remove("opening");
});

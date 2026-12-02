NIKAH INVITATION WEBSITE

Files:
- index.html: website entry point
- style.css: responsive styling and envelope/card animations
- script.js: envelope interaction and audio controls
- assets/invitation.png: your supplied original invitation image
- audio/arabic-background.mp3: add your own licensed Arabic background audio here

AUDIO:
The website is configured to start audio after the visitor clicks the envelope.
Browsers require a user gesture before audio playback. Add an MP3 named exactly
arabic-background.mp3 inside the audio folder. No audio track was supplied, so
the website does not bundle an unlicensed recording.

PREVIEW:
Open index.html in a modern browser. For best results, upload the whole folder
to a static host such as Netlify or GitHub Pages.

FREE HOSTING:
1. Create a free account on Netlify.
2. Choose Add new site / Deploy manually.
3. Upload the extracted website folder (the folder containing index.html).
4. Netlify will provide a public shareable URL.

Keep the folder structure unchanged when uploading.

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

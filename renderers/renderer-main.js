// renderer.js
document.addEventListener('DOMContentLoaded', () => {
  loadPoints();
});

const readingBtn = document.getElementById('readingBtn');
if (readingBtn) {
  readingBtn.addEventListener('click', async () => {
    await window.api.prepareArray("reading");

  // 2) only after that's done, run the query
    const data = await window.api.getQuery("reading");
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('reading.html');
    }, 500);
  });
}

const listeningBtn = document.getElementById('listeningBtn');
if (listeningBtn) {
  listeningBtn.addEventListener('click', async () => {
    await window.api.prepareArray("listening");

  // 2) only after that's done, run the query
    const data = await window.api.getQuery("listening");
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('listening.html');
    }, 500);
  });
}

const speakingBtn = document.getElementById('speakingBtn');
if (speakingBtn) {
  speakingBtn.addEventListener('click', () => {
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('speaking.html');
    }, 500);
  });
}

const writingBtn = document.getElementById('writingBtn');
if (writingBtn) {
  writingBtn.addEventListener('click', () => {
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('writing.html');
    }, 500);
  });
}

const uoeBtn = document.getElementById('uoeBtn');
if (uoeBtn) {
  uoeBtn.addEventListener('click', async () => {
    await window.api.prepareArray("uoe");

    // 2) only after that's done, run the query
    const data = await window.api.getQuery("uoe");
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('uoe.html');
    }, 500);
  });
}


function loadPoints(){
  window.api.getPointsData().then(data => {
    console.log(data);
    document.getElementById('readingPoints').innerText = data[0].points;
    document.getElementById('speakingPoints').innerText = data[1].points;
    document.getElementById('listeningPoints').innerText = data[2].points;
    document.getElementById('writingPoints').innerText = data[3].points;
    document.getElementById('uoePoints').innerText = data[4].points;
});
}
const backBtn = document.getElementById('back');
if (backBtn) {
  backBtn.addEventListener('click', () => {
    const fade = document.getElementById('white-fade-out');
    fade.style.opacity = 1;
    fade.style.pointerEvents = 'auto';

    setTimeout(() => {
      window.api.loadPage('index.html');
    }, 500);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  radioProgress();
  loadReadingText();
});

function loadText(){
  window.api.getReadingData().then(data => {
    document.getElementById('maintext').innerText = data[0].text;
    document.getElementById('q1').innerText = data[0].questions;
    document.getElementById('q2').innerText = data[1].questions;
    document.getElementById('q3').innerText = data[2].questions;
    document.getElementById('q4').innerText = data[3].questions;
    document.getElementById('q5').innerText = data[4].questions;
});
}

function loadReadingText(){
  window.api.getReadingData().then(data => {
    document.getElementById('maintext').innerText = data[1];
    q1 = data[3][0];
    q2 = data[3][1];
    q3 = data[3][2];
    q4 = data[3][3];
    q5 = data[3][4];
    
    choice1 = q1.split(';');
    choice2 = q2.split(';');
    choice3 = q3.split(';');
    choice4 = q4.split(';');
    choice5 = q5.split(';');

    document.getElementById('q1').innerText = data[2][0];
    document.getElementById('q2').innerText = data[2][1];
    document.getElementById('q3').innerText = data[2][2];
    document.getElementById('q4').innerText = data[2][3];
    document.getElementById('q5').innerText = data[2][4];

    const choices = [choice1, choice2, choice3, choice4, choice5];

    for (let i = 0; i < choices.length; i++) {
      const choice = choices[i];
      for (let j = 0; j < choice.length; j++) {
        const letter = String.fromCharCode(65 + j); // 65 is 'A'
        const elementId = `choice${letter}${i + 1}`;
        document.getElementById(elementId).innerText = choice[j];
      }
    }
  });
}

function submit(){
  window.api.getReadingData().then(data => {
    const correct = data[4];

    const result = {};

    for (let i = 1; i <= 5; i++) {
      for (const letter of ['a', 'b', 'c']) {
        const id = `radio${letter.toUpperCase()}${i}`;
        const key = `${letter}${i}`;
        result[key] = document.getElementById(id).checked ? letter : 0;
      }
    }

    const selected = [[result.a1,result.b1,result.c1],[result.a2,result.b2,result.c2],[result.a3,result.b3,result.c3],[result.a4,result.b4,result.c4],[result.a5,result.b5,result.c5]]
    trPoints = 0;

    for (let i = 0; i < 5; i++) {
      if (selected[i][0] == correct[i] || selected[i][1] == correct[i] || selected[i][2] == correct[i]){
      trPoints++;
      }
    }
    
    if (trPoints >= 3) {
      window.api.readingEvaluation(1);
    } else {
      window.api.readingEvaluation(0);
    }
  });
  document.getElementById("submitBtn").disabled = true;

  const radio = document.getElementById('radioA1');
  radio.style.accentColor = 'green'; // any valid CSS color
  //radio.disabled = true;
}

function changeColor() {
    const radio = document.getElementById('radioA1');
    radio.style.accentColor = 'green'; // any valid CSS color
    radio.disabled = true;
  }

function radioProgress(){  
  const answeredRows = new Set();
  const radios = document.querySelectorAll('.radioBtn');
  const progressFill = document.getElementById('progressFill');

  radios.forEach(radio => {
    radio.addEventListener('change', () => {
      const row = radio.dataset.row;

      if (!answeredRows.has(row)) {
        answeredRows.add(row);
        updateProgress(answeredRows.size * 20); // 1 row = 20%
      }
    });
  });

  function updateProgress(percent) {
    progressFill.style.width = `${percent}%`; // Smooth transition from CSS
  }
}
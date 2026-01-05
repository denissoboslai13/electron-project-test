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

function updateProgress(percent) {
    progressFill.style.width = `${percent}%`; // Smooth transition from CSS
  }

function addCheck(containerNumber) {
  const container = document.getElementById(containerNumber);
  const newDiv = document.createElement('div');
  const icon = document.createElement('i');
  newDiv.classList.add('correct');
  icon.classList.add('fa-solid', 'fa-check');
  newDiv.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    newDiv.classList.add('show');
  })
}

function addX(containerNumber){
  const container = document.getElementById(containerNumber);
  const newDiv = document.createElement('div');
  const icon = document.createElement('i');
  newDiv.classList.add('fail');
  icon.classList.add('fa-solid', 'fa-xmark');
  newDiv.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    newDiv.classList.add('show');
  })
}

function markSentences() {
  const container = document.getElementById('maintext')
  
  window.api.getReadingData().then(data => {
    const sentences = data[5];

    console.log(sentences)

    sentences.forEach((sentence, index) => {
    const className = `highlight${index + 1}`;
    const regex = new RegExp(sentence.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); // Escape special characters
    container.innerHTML = container.innerHTML.replace(
      regex,
      `<span class="${className}">${sentence}</span>`
      );
    });
  
  document.querySelector('.infoHelp1').addEventListener('mouseout', () => {
    document.querySelector('.highlight1').style.backgroundColor = 'var(--bg-color)';
    document.querySelector('.highlight1').style.color = 'var(--text-muted)';
  });

  document.querySelector('.infoHelp1').addEventListener('mouseover', () => {
    document.querySelector('.highlight1').style.backgroundColor = 'var(--highlight-color)';
    document.querySelector('.highlight1').style.color = 'var(--bg-color)';
  });



  document.querySelector('.infoHelp2').addEventListener('mouseout', () => {
    document.querySelector('.highlight2').style.backgroundColor = 'var(--bg-color)';
    document.querySelector('.highlight2').style.color = 'var(--text-muted)';
  });

  document.querySelector('.infoHelp2').addEventListener('mouseover', () => {
    document.querySelector('.highlight2').style.backgroundColor = 'var(--highlight-color)';
    document.querySelector('.highlight2').style.color = 'var(--bg-color)';
  });



  document.querySelector('.infoHelp3').addEventListener('mouseout', () => {
    document.querySelector('.highlight3').style.backgroundColor = 'var(--bg-color)';
    document.querySelector('.highlight3').style.color = 'var(--text-muted)';
  });

  document.querySelector('.infoHelp3').addEventListener('mouseover', () => {
    document.querySelector('.highlight3').style.backgroundColor = 'var(--highlight-color)';
    document.querySelector('.highlight3').style.color = 'var(--bg-color)';
  });



  document.querySelector('.infoHelp4').addEventListener('mouseout', () => {
    document.querySelector('.highlight4').style.backgroundColor = 'var(--bg-color)';
    document.querySelector('.highlight4').style.color = 'var(--text-muted)';
  });

  document.querySelector('.infoHelp4').addEventListener('mouseover', () => {
    document.querySelector('.highlight4').style.backgroundColor = 'var(--highlight-color)';
    document.querySelector('.highlight4').style.color = 'var(--bg-color)';
  });



  document.querySelector('.infoHelp5').addEventListener('mouseout', () => {
    document.querySelector('.highlight5').style.backgroundColor = 'var(--bg-color)';
    document.querySelector('.highlight5').style.color = 'var(--text-muted)';
  });

  document.querySelector('.infoHelp5').addEventListener('mouseover', () => {
    document.querySelector('.highlight5').style.backgroundColor = 'var(--highlight-color)';
    document.querySelector('.highlight5').style.color = 'var(--bg-color)';
  });
  })
  
}

function addI1 (){
  const container = document.getElementById('infoContain1');
  const icon = document.createElement('i');
  icon.classList.add('fa-solid', 'fa-circle-info', 'infoHelp1');

  const newDiv = document.createElement('div');
  newDiv.classList.add('infoHelp');
  newDiv.textContent = 'some text idk';
  

  container.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    icon.classList.add('show');
  })
}

function addI2 (){
  const container = document.getElementById('infoContain2');
  const icon = document.createElement('i');
  icon.classList.add('fa-solid', 'fa-circle-info', 'infoHelp2');

  const newDiv = document.createElement('div');
  newDiv.classList.add('infoHelp');
  newDiv.textContent = 'some text idk';
  

  container.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    icon.classList.add('show');
  })
}

function addI3 (){
  const container = document.getElementById('infoContain3');
  const icon = document.createElement('i');
  icon.classList.add('fa-solid', 'fa-circle-info', 'infoHelp3');

  const newDiv = document.createElement('div');
  newDiv.classList.add('infoHelp');
  newDiv.textContent = 'some text idk';
  

  container.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    icon.classList.add('show');
  })
}

function addI4 (){
  const container = document.getElementById('infoContain4');
  const icon = document.createElement('i');
  icon.classList.add('fa-solid', 'fa-circle-info', 'infoHelp4');

  const newDiv = document.createElement('div');
  newDiv.classList.add('infoHelp');
  newDiv.textContent = 'some text idk';
  

  container.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    icon.classList.add('show');
  })
}

function addI5 (){
  const container = document.getElementById('infoContain5');
  const icon = document.createElement('i');
  icon.classList.add('fa-solid', 'fa-circle-info', 'infoHelp5');

  const newDiv = document.createElement('div');
  newDiv.classList.add('infoHelp');
  newDiv.textContent = 'some text idk';
  

  container.appendChild(icon);
  container.appendChild(newDiv);
  requestAnimationFrame(() => {
    icon.classList.add('show');
  })
}

function submit(){
  addI1();
  addI2();
  addI3();
  addI4();
  addI5();

  markSentences();
  window.api.getReadingData().then(data => {
    const correct = data[4];
    console.log(correct);

    const result = {};

    for (let i = 1; i <= 5; i++) {
      for (const letter of ['a', 'b', 'c']) {
        const id = `radio${letter.toUpperCase()}${i}`;
        const key = `${letter}${i}`;
        result[key] = document.getElementById(id).checked ? letter : 0;
      }
    }

    const selected = [[result.a1,result.b1,result.c1],[result.a2,result.b2,result.c2],[result.a3,result.b3,result.c3],[result.a4,result.b4,result.c4],[result.a5,result.b5,result.c5]]
    console.log(selected)
    trPoints = 0;

    for (let i = 0; i < 5; i++) {
      if (selected[i][0] == correct[i] || selected[i][1] == correct[i] || selected[i][2] == correct[i]){
      trPoints++;
      }
    }

    // sekcia 1
    if ((selected[0][0] == 0 && selected[0][1] == 0 && selected[0][2] == 0)){
      if ((document.getElementById('radioA1').value.toLowerCase() !== 0) && (document.getElementById('radioA1').value.toLowerCase() == correct[0])){
        
        document.getElementById('radioA1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA1').disabled = true;

        document.getElementById('radioB1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB1').disabled = true;

        document.getElementById('radioC1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC1').disabled = true;
        
      }
      else if ((document.getElementById('radioB1').value.toLowerCase() !== 0) && (document.getElementById('radioB1').value.toLowerCase() == correct[0])){

        document.getElementById('radioB1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB1').disabled = true;

        document.getElementById('radioA1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA1').disabled = true;

        document.getElementById('radioC1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC1').disabled = true;

      }
      else if ((document.getElementById('radioC1').value.toLowerCase() !== 0) && (document.getElementById('radioC1').value.toLowerCase() == correct[0])){

        document.getElementById('radioC1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC1').disabled = true;

        document.getElementById('radioA1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA1').disabled = true;

        document.getElementById('radioB1').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB1').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB1').disabled = true;

      }
    }
    else if ((selected[0][0] !== 0) && (selected[0][0] == correct[0])) {
      document.getElementById('radioA1').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioA1').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container1');
      document.getElementById('radioA1').disabled = true;
    } 
    else if ((selected[0][0] !== 0) && (selected[0][0] !== correct[0])) {
      document.getElementById('radioA1').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioA1').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container1');
      document.getElementById('radioA1').disabled = true;

      if ((document.getElementById('radioB1').value.toLowerCase() !== 0) && (document.getElementById('radioB1').value.toLowerCase() == correct[0]))  {
        document.getElementById('radioB1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB1').disabled = true;
      }
      else if ((document.getElementById('radioC1').value.toLowerCase() !== 0) && (document.getElementById('radioC1').value.toLowerCase() == correct[0])){
        document.getElementById('radioC1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC1').disabled = true;
      }
    }

    if ((selected[0][1] !== 0) && (selected[0][1] == correct[0])) {
      document.getElementById('radioB1').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioB1').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container2');
      document.getElementById('radioB1').disabled = true;
    } 
    else if ((selected[0][1] !== 0) && (selected[0][1] !== correct[0])) {
      document.getElementById('radioB1').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioB1').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container2');
      document.getElementById('radioB1').disabled = true;

      if ((document.getElementById('radioA1').value.toLowerCase() !== 0) && (document.getElementById('radioA1').value.toLowerCase() == correct[0]))  {
        document.getElementById('radioA1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA1').disabled = true;
      }
      else if ((document.getElementById('radioC1').value.toLowerCase() !== 0) && (document.getElementById('radioC1').value.toLowerCase() == correct[0])){
        document.getElementById('radioC1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC1').disabled = true;
      }
    }

    if ((selected[0][2] !== 0) && (selected[0][2] == correct[0])) {
      document.getElementById('radioC1').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioC1').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container3');
      document.getElementById('radioC1').disabled = true;
    } 
    else if ((selected[0][2] !== 0) && (selected[0][2] !== correct[0])) {
      document.getElementById('radioC1').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioC1').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container3');
      document.getElementById('radioC1').disabled = true;

      if ((document.getElementById('radioA1').value.toLowerCase() !== 0) && (document.getElementById('radioA1').value.toLowerCase() == correct[0]))  {
        document.getElementById('radioA1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA1').disabled = true;
      }
      else if ((document.getElementById('radioB1').value.toLowerCase() !== 0) && (document.getElementById('radioB1').value.toLowerCase() == correct[0])){
        document.getElementById('radioB1').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB1').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB1').disabled = true;
      }
    }

    // sekcia 2
    if ((selected[1][0] == 0 && selected[1][1] == 0 && selected[1][2] == 0)){
      if ((document.getElementById('radioA2').value.toLowerCase() !== 0) && (document.getElementById('radioA2').value.toLowerCase() == correct[1])){
        
        document.getElementById('radioA2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA2').disabled = true;

        document.getElementById('radioB2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB2').disabled = true;

        document.getElementById('radioC2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC2').disabled = true;
        
      }
      else if ((document.getElementById('radioB2').value.toLowerCase() !== 0) && (document.getElementById('radioB2').value.toLowerCase() == correct[1])){

        document.getElementById('radioB2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB2').disabled = true;

        document.getElementById('radioA2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA2').disabled = true;

        document.getElementById('radioC2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC2').disabled = true;

      }
      else if ((document.getElementById('radioC2').value.toLowerCase() !== 0) && (document.getElementById('radioC2').value.toLowerCase() == correct[1])){

        document.getElementById('radioC2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC2').disabled = true;

        document.getElementById('radioA2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA2').disabled = true;

        document.getElementById('radioB2').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB2').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB2').disabled = true;

      }
    }
    if ((selected[1][0] !== 0) && (selected[1][0] == correct[1])) {
      document.getElementById('radioA2').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioA2').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container4');
      document.getElementById('radioA2').disabled = true;
    } 
    else if ((selected[1][0] !== 0) && (selected[1][0] !== correct[1])) {
      document.getElementById('radioA2').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioA2').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container4');
      document.getElementById('radioA2').disabled = true;

      if ((document.getElementById('radioB2').value.toLowerCase() !== 0) && (document.getElementById('radioB2').value.toLowerCase() == correct[1]))  {
        document.getElementById('radioB2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB2').disabled = true;
      }
      else if ((document.getElementById('radioC2').value.toLowerCase() !== 0) && (document.getElementById('radioC2').value.toLowerCase() == correct[1])){
        document.getElementById('radioC2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC2').disabled = true;
      }
    }

    if ((selected[1][1] !== 0) && (selected[1][1] == correct[1])) {
      document.getElementById('radioB2').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioB2').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container5');
      document.getElementById('radioB2').disabled = true;
    } 
    else if ((selected[1][1] !== 0) && (selected[1][1] !== correct[1])) {
      document.getElementById('radioB2').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioB2').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container5');
      document.getElementById('radioB2').disabled = true;

      if ((document.getElementById('radioA2').value.toLowerCase() !== 0) && (document.getElementById('radioA2').value.toLowerCase() == correct[1]))  {
        document.getElementById('radioA2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA2').disabled = true;
      }
      else if ((document.getElementById('radioC2').value.toLowerCase() !== 0) && (document.getElementById('radioC2').value.toLowerCase() == correct[1])){
        document.getElementById('radioC2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC2').disabled = true;
      }
    }

    if ((selected[1][2] !== 0) && (selected[1][2] == correct[1])) {
      document.getElementById('radioC2').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioC2').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container6');
      document.getElementById('radioC2').disabled = true;
    } 
    else if ((selected[1][2] !== 0) && (selected[1][2] !== correct[1])) {
      document.getElementById('radioC2').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioC2').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container6');
      document.getElementById('radioC2').disabled = true;

      if ((document.getElementById('radioA2').value.toLowerCase() !== 0) && (document.getElementById('radioA2').value.toLowerCase() == correct[1]))  {
        document.getElementById('radioA2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA2').disabled = true;
      }
      else if ((document.getElementById('radioB2').value.toLowerCase() !== 0) && (document.getElementById('radioB2').value.toLowerCase() == correct[1])){
        document.getElementById('radioB2').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB2').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB2').disabled = true;
      }
    }

    // sekcia 3
    if ((selected[2][0] == 0 && selected[2][1] == 0 && selected[2][2] == 0)){
      if ((document.getElementById('radioA3').value.toLowerCase() !== 0) && (document.getElementById('radioA3').value.toLowerCase() == correct[2])){
        
        document.getElementById('radioA3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA3').disabled = true;

        document.getElementById('radioB3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB3').disabled = true;

        document.getElementById('radioC3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC3').disabled = true;
        
      }
      else if ((document.getElementById('radioB3').value.toLowerCase() !== 0) && (document.getElementById('radioB3').value.toLowerCase() == correct[2])){

        document.getElementById('radioB3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB3').disabled = true;

        document.getElementById('radioA3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA3').disabled = true;

        document.getElementById('radioC3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC3').disabled = true;

      }
      else if ((document.getElementById('radioC3').value.toLowerCase() !== 0) && (document.getElementById('radioC3').value.toLowerCase() == correct[2])){

        document.getElementById('radioC3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC3').disabled = true;

        document.getElementById('radioA3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA3').disabled = true;

        document.getElementById('radioB3').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB3').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB3').disabled = true;

      }
    }
    if ((selected[2][0] !== 0) && (selected[2][0] == correct[2])) {
      document.getElementById('radioA3').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioA3').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container7');
      document.getElementById('radioA3').disabled = true;
    } 
    else if ((selected[2][0] !== 0) && (selected[2][0] !== correct[2])) {
      document.getElementById('radioA3').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioA3').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container7');
      document.getElementById('radioA3').disabled = true;

      if ((document.getElementById('radioB3').value.toLowerCase() !== 0) && (document.getElementById('radioB3').value.toLowerCase() == correct[2]))  {
        document.getElementById('radioB3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB3').disabled = true;
      }
      else if ((document.getElementById('radioC3').value.toLowerCase() !== 0) && (document.getElementById('radioC3').value.toLowerCase() == correct[2])){
        document.getElementById('radioC3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC3').disabled = true;
      }
    }

    if ((selected[2][1] !== 0) && (selected[2][1] == correct[2])) {
      document.getElementById('radioB3').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioB3').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container8');
      document.getElementById('radioB3').disabled = true;
    } 
    else if ((selected[2][1] !== 0) && (selected[2][1] !== correct[2])) {
      document.getElementById('radioB3').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioB3').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container8');
      document.getElementById('radioB3').disabled = true;

      if ((document.getElementById('radioA3').value.toLowerCase() !== 0) && (document.getElementById('radioA3').value.toLowerCase() == correct[2]))  {
        document.getElementById('radioA3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA3').disabled = true;
      }
      else if ((document.getElementById('radioC3').value.toLowerCase() !== 0) && (document.getElementById('radioC3').value.toLowerCase() == correct[2])){
        document.getElementById('radioC3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC3').disabled = true;
      }
    }

    if ((selected[2][2] !== 0) && (selected[2][2] == correct[2])) {
      document.getElementById('radioC3').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioC3').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container9');
      document.getElementById('radioC3').disabled = true;
    } 
    else if ((selected[2][2] !== 0) && (selected[2][2] !== correct[2])) {
      document.getElementById('radioC3').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioC3').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container9');
      document.getElementById('radioC3').disabled = true;

      if ((document.getElementById('radioA3').value.toLowerCase() !== 0) && (document.getElementById('radioA3').value.toLowerCase() == correct[2]))  {
        document.getElementById('radioA3').style.borderColor = 'var(--radio-correct)';
        ňdocument.getElementById('radioA3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA3').disabled = true;
      }
      else if ((document.getElementById('radioB3').value.toLowerCase() !== 0) && (document.getElementById('radioB3').value.toLowerCase() == correct[2])){
        document.getElementById('radioB3').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB3').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB3').disabled = true;
      }
    }
    
    // sekcia 4
    if ((selected[3][0] == 0 && selected[3][1] == 0 && selected[3][2] == 0)){
      if ((document.getElementById('radioA4').value.toLowerCase() !== 0) && (document.getElementById('radioA4').value.toLowerCase() == correct[3])){
        
        document.getElementById('radioA4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA4').disabled = true;

        document.getElementById('radioB4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB4').disabled = true;

        document.getElementById('radioC4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC4').disabled = true;
        
      }
      else if ((document.getElementById('radioB4').value.toLowerCase() !== 0) && (document.getElementById('radioB4').value.toLowerCase() == correct[3])){

        document.getElementById('radioB4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB4').disabled = true;

        document.getElementById('radioA4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA4').disabled = true;

        document.getElementById('radioC4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC4').disabled = true;

      }
      else if ((document.getElementById('radioC1').value.toLowerCase() !== 0) && (document.getElementById('radioC1').value.toLowerCase() == correct[3])){

        document.getElementById('radioC4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC4').disabled = true;

        document.getElementById('radioA4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA4').disabled = true;

        document.getElementById('radioB4').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB4').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB4').disabled = true;

      }
    }
    if ((selected[3][0] !== 0) && (selected[3][0] == correct[3])) {
      document.getElementById('radioA4').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioA4').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container10');
      document.getElementById('radioA4').disabled = true;
    } 
    else if ((selected[3][0] !== 0) && (selected[3][0] !== correct[3])) {
      document.getElementById('radioA4').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioA4').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container10');
      document.getElementById('radioA4').disabled = true;

      if ((document.getElementById('radioB4').value.toLowerCase() !== 0) && (document.getElementById('radioB4').value.toLowerCase() == correct[3]))  {
        document.getElementById('radioB4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB4').disabled = true;
      }
      else if ((document.getElementById('radioC4').value.toLowerCase() !== 0) && (document.getElementById('radioC4').value.toLowerCase() == correct[3])){
        document.getElementById('radioC4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC4').disabled = true;
      }
    }

    if ((selected[3][1] !== 0) && (selected[3][1] == correct[3])) {
      document.getElementById('radioB4').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioB4').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container11');
      document.getElementById('radioB4').disabled = true;
    } 
    else if ((selected[3][1] !== 0) && (selected[3][1] !== correct[3])) {
      document.getElementById('radioB4').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioB4').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container11');
      document.getElementById('radioB4').disabled = true;

      if ((document.getElementById('radioA4').value.toLowerCase() !== 0) && (document.getElementById('radioA4').value.toLowerCase() == correct[3]))  {
        document.getElementById('radioA4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA4').disabled = true;
      }
      else if ((document.getElementById('radioC4').value.toLowerCase() !== 0) && (document.getElementById('radioC4').value.toLowerCase() == correct[3])){
        document.getElementById('radioC4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC4').disabled = true;
      }
    }

    if ((selected[3][2] !== 0) && (selected[3][2] == correct[3])) {
      document.getElementById('radioC4').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioC4').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container12');
      document.getElementById('radioC4').disabled = true;
    } 
    else if ((selected[3][2] !== 0) && (selected[3][2] !== correct[3])) {
      document.getElementById('radioC4').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioC4').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container12');
      document.getElementById('radioC4').disabled = true;

      if ((document.getElementById('radioA4').value.toLowerCase() !== 0) && (document.getElementById('radioA4').value.toLowerCase() == correct[3]))  {
        document.getElementById('radioA4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA4').disabled = true;
      }
      else if ((document.getElementById('radioB4').value.toLowerCase() !== 0) && (document.getElementById('radioB4').value.toLowerCase() == correct[3])){
        document.getElementById('radioB4').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB4').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB4').disabled = true;
      }
    }
    
    // sekcia 5
    if ((selected[4][0] == 0 && selected[4][1] == 0 && selected[4][2] == 0)){
      if ((document.getElementById('radioA5').value.toLowerCase() !== 0) && (document.getElementById('radioA5').value.toLowerCase() == correct[4])){
        
        document.getElementById('radioA5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA5').disabled = true;

        document.getElementById('radioB5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB5').disabled = true;

        document.getElementById('radioC5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC5').disabled = true;
        
      }
      else if ((document.getElementById('radioB5').value.toLowerCase() !== 0) && (document.getElementById('radioB5').value.toLowerCase() == correct[4])){

        document.getElementById('radioB5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB5').disabled = true;

        document.getElementById('radioA5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA5').disabled = true;

        document.getElementById('radioC5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioC5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioC5').disabled = true;

      }
      else if ((document.getElementById('radioC5').value.toLowerCase() !== 0) && (document.getElementById('radioC5').value.toLowerCase() == correct[4])){

        document.getElementById('radioC5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC5').disabled = true;

        document.getElementById('radioA5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioA5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioA5').disabled = true;

        document.getElementById('radioB5').style.borderColor = 'var(--radio-incorrect)';
        document.getElementById('radioB5').style.backgroundColor = 'var(--radio-incorrect)';
        document.getElementById('radioB5').disabled = true;

      }
    }

    if ((selected[4][0] !== 0) && (selected[4][0] == correct[4])) {
      document.getElementById('radioA5').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioA5').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container13');
      document.getElementById('radioA5').disabled = true;
    } 
    else if ((selected[4][0] !== 0) && (selected[4][0] !== correct[4])) {
      document.getElementById('radioA5').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioA5').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container13');
      document.getElementById('radioA5').disabled = true;

      if ((document.getElementById('radioB5').value.toLowerCase() !== 0) && (document.getElementById('radioB5').value.toLowerCase() == correct[4]))  {
        document.getElementById('radioB5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB5').disabled = true;
      }
      else if ((document.getElementById('radioC5').value.toLowerCase() !== 0) && (document.getElementById('radioC5').value.toLowerCase() == correct[4])){
        document.getElementById('radioC5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC5').disabled = true;
      }
    }

    if ((selected[4][1] !== 0) && (selected[4][1] == correct[4])) {
      document.getElementById('radioB5').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioB5').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container14');
      document.getElementById('radioB5').disabled = true;
    } 
    else if ((selected[4][1] !== 0) && (selected[4][1] !== correct[4])) {
      document.getElementById('radioB5').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioB5').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container14');
      document.getElementById('radioB5').disabled = true;

      if ((document.getElementById('radioA5').value.toLowerCase() !== 0) && (document.getElementById('radioA5').value.toLowerCase() == correct[4]))  {
        document.getElementById('radioA5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA5').disabled = true;
      }
      else if ((document.getElementById('radioC5').value.toLowerCase() !== 0) && (document.getElementById('radioC5').value.toLowerCase() == correct[4])){
        document.getElementById('radioC5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioC5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioC5').disabled = true;
      }
    }

    if ((selected[4][2] !== 0) && (selected[4][2] == correct[4])) {
      document.getElementById('radioC5').style.borderColor = 'var(--radio-correct)';
      document.getElementById('radioC5').style.backgroundColor = 'var(--radio-correct)';
      addCheck('container15');
      document.getElementById('radioC5').disabled = true;
    } 
    else if ((selected[4][2] !== 0) && (selected[4][2] !== correct[4])) {
      document.getElementById('radioC5').style.borderColor = 'var(--radio-incorrect)';
      document.getElementById('radioC5').style.backgroundColor = 'var(--radio-incorrect)';
      addX('container15');
      document.getElementById('radioC5').disabled = true;

      if ((document.getElementById('radioA5').value.toLowerCase() !== 0) && (document.getElementById('radioA5').value.toLowerCase() == correct[4]))  {
        document.getElementById('radioA5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioA5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioA5').disabled = true;
      }
      else if ((document.getElementById('radioB5').value.toLowerCase() !== 0) && (document.getElementById('radioB5').value.toLowerCase() == correct[4])){
        document.getElementById('radioB5').style.borderColor = 'var(--radio-correct)';
        document.getElementById('radioB5').style.backgroundColor = 'var(--radio-correct)';
        document.getElementById('radioB5').disabled = true;
      }
    }

    document.getElementById('radioA1').disabled = true;
    document.getElementById('radioA2').disabled = true;
    document.getElementById('radioA3').disabled = true;
    document.getElementById('radioA4').disabled = true;
    document.getElementById('radioA5').disabled = true;

    document.getElementById('radioB1').disabled = true;
    document.getElementById('radioB2').disabled = true;
    document.getElementById('radioB3').disabled = true;
    document.getElementById('radioB4').disabled = true;
    document.getElementById('radioB5').disabled = true;

    document.getElementById('radioC1').disabled = true;
    document.getElementById('radioC2').disabled = true;
    document.getElementById('radioC3').disabled = true;
    document.getElementById('radioC4').disabled = true;
    document.getElementById('radioC5').disabled = true;

    if (trPoints >= 3) {
      window.api.readingEvaluation(1);
      document.getElementById('progressFill').style.backgroundColor = 'var(--progress-pass)';
      document.getElementById('scoreText').innerText = 'Your score: ' + trPoints*20 +'/100';
      document.getElementById('scoreText').style.opacity = 1;
      document.getElementById('textFlex').style.gap = '100px';
    } else {
      window.api.readingEvaluation(0);
      document.getElementById('progressFill').style.backgroundColor = 'var(--progress-fail)';
      document.getElementById('scoreText').innerText = 'Your score: ' + trPoints*20 +'/100';
      document.getElementById('scoreText').style.opacity = 1;
      document.getElementById('textFlex').style.gap = '100px';
    }

    updateProgress(100);

  });
  document.getElementById("submitBtn").disabled = true;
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
}
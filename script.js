/* MathQuiz 30s – varianta completă, cu punctaj live și clasament local */

const questions = [
  {"q":"7 + 5 × 2 = ?","a":"17","b":"24","c":"19","d":"14","correct":"b"},
  {"q":"12 × 12 = ?","a":"144","b":"121","c":"132","d":"100","correct":"a"},
  {"q":"Cât este 2³?","a":"6","b":"8","c":"4","d":"9","correct":"b"},
  {"q":"√144 = ?","a":"13","b":"14","c":"12","d":"11","correct":"c"},
  {"q":"1/4 + 1/2 = ?","a":"3/4","b":"1/6","c":"2/6","d":"1/8","correct":"a"},
  {"q":"Câte grade are unghiul drept?","a":"90","b":"180","c":"60","d":"45","correct":"a"},
  {"q":"3 x 4 = ?","a":"3","b":"6","c":"9","d":"12","correct":"d"},
  {"q":"2 + 2 × 2 = ?","a":"6","b":"8","c":"4","d":"5","correct":"a"},
  {"q":"Care este 15% din 200?","a":"20","b":"25","c":"30","d":"35","correct":"c"},
  {"q":"Câte laturi are un hexagon?","a":"5","b":"6","c":"7","d":"8","correct":"b"},
  {"q":"π ≈ ?","a":"3.12","b":"3.14","c":"3.41","d":"3.04","correct":"b"},
  {"q":"2⁵ = ?","a":"16","b":"32","c":"10","d":"64","correct":"b"},
  {"q":"Cât este 0,5 + 0,25?","a":"0,75","b":"1","c":"0,5","d":"0,25","correct":"a"},
  {"q":"4 x 6 = ?","a":"16","b":"24","c":"12","d":"8","correct":"b"},
  {"q":"Câte minute are o oră și jumătate?","a":"60","b":"90","c":"100","d":"75","correct":"b"},
  {"q":"Câte secunde are un minut?","a":"60","b":"100","c":"50","d":"30","correct":"a"},
  {"q":"100 ÷ 4 = ?","a":"20","b":"25","c":"30","d":"50","correct":"b"},
  {"q":"Complementul unghiului de 35°?","a":"145°","b":"55°","c":"65°","d":"90°","correct":"b"},
  {"q":"Câte laturi are un pentagon?","a":"4","b":"5","c":"6","d":"7","correct":"b"},
  {"q":"Media numerelor 4, 6 și 8?","a":"5","b":"6","c":"7","d":"8","correct":"b"}
];

let current = 0, score = 0, timer, timeLeft = 30, muted = false;

const startBtn   = document.getElementById('startBtn');
const muteBtn    = document.getElementById('muteBtn');
const timerEl    = document.getElementById('timer');
const scoreEl    = document.getElementById('score');
const questionBox= document.getElementById('questionBox');
const answersDiv = document.getElementById('answers');
const endScreen  = document.getElementById('endScreen');
const finalScoreEl = document.getElementById('finalScore');
const playerNameInp = document.getElementById('playerName');
const saveBtn    = document.getElementById('saveBtn');
const leaderboard = document.getElementById('leaderboard');

startBtn.onclick = startGame;
muteBtn.onclick = () => {
  muted = !muted;
  muteBtn.textContent = muted ? '🔇' : '🔊';
};

function startGame() {
  document.getElementById('startScreen').classList.add('hidden');
  document.getElementById('game').classList.remove('hidden');
  current = 0; score = 0;
  loadQuestion();
}

function loadQuestion() {
  if (current >= questions.length) return endGame();
  const q = questions[current];
  questionBox.textContent = q.q;
  answersDiv.innerHTML = '';
  ['a','b','c','d'].forEach(l=>{
    const btn=document.createElement('button');
    btn.textContent=q[l];
    btn.className='answerBtn';
    btn.onclick=()=>selectAnswer(l===q.correct);
    answersDiv.appendChild(btn);
  });
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  scoreEl.textContent = score;               // punctaj live
  timer = setInterval(()=>{
    timeLeft--;
    timerEl.textContent = timeLeft;
    if(timeLeft<=0) selectAnswer(false);
  },1000);
}

function selectAnswer(correct) {
  clearInterval(timer);
  if(correct) {
    const pts = Math.round((timeLeft/30)*1000);
    score += pts;
    scoreEl.textContent = score;            // actualizare live
  }
  current++;
  setTimeout(loadQuestion,300);
}

function endGame() {
  document.getElementById('game').classList.add('hidden');
  endScreen.classList.remove('hidden');
  finalScoreEl.textContent = `Scor final: ${score}`;
  playerNameInp.style.display='inline-block';
  saveBtn.style.display='inline-block';
  displayTop();
  saveBtn.onclick=()=>{
    const name=playerNameInp.value.trim()||'Anonim';
    const top=JSON.parse(localStorage.getItem('mathTop')||'[]');
    top.push({name,score});
    top.sort((a,b)=>b.score-a.score);
    top.splice(10);
    localStorage.setItem('mathTop',JSON.stringify(top));
    displayTop();
    playerNameInp.style.display='none';
    saveBtn.style.display='none';
  };
}

function displayTop() {
  const top=JSON.parse(localStorage.getItem('mathTop')||'[]');
  leaderboard.innerHTML='';
  top.forEach((e,i)=>{
    const li=document.createElement('li');
    li.textContent=`${i+1}. ${e.name} – ${e.score}`;
    leaderboard.appendChild(li);
  });
}
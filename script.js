
const queens = [
  {
    name: "Էրատո",
    period: "Ք.ա. I դար – մ.թ. I դարի սկիզբ",
    icon: "👑",
    color: "#7957c8",
    role: "Արտաշեսյան շրջանի գահակալ",
    info: "Էրատոն Արտաշեսյան արքայատոհմի վերջին շրջանի նշանավոր գահակալներից էր։ Նրա մասին տեղեկությունները պահպանվել են նաև դրամագիտական նյութերում։",
    fact: "Էրատոյի պատմության ուսումնասիրության համար կարևոր են հին դրամները։"
  },
  {
    name: "Փառանձեմ",
    period: "IV դար",
    icon: "👸",
    color: "#f26b65",
    role: "Արշակ Բ-ի կին, Պապի մայր",
    info: "Փառանձեմը Արշակ Բ-ի կինն էր և Պապ թագավորի մայրը։ Հայ պատմության մեջ հիշվում է նաև Արտագերս ամրոցի պաշտպանության իրադարձությունների հետ կապված։",
    fact: "Նրա մասին կարևոր տեղեկություններ է հաղորդում Փավստոս Բուզանդը։"
  },
  {
    name: "Զարմանդուխտ",
    period: "IV դարի վերջ",
    icon: "👑",
    color: "#31ad9c",
    role: "Արշակունյաց շրջանի թագուհի",
    info: "Զարմանդուխտը հիշատակվում է IV դարի վերջի հայոց պատմության մեջ՝ որպես արքունական կարևոր գործիչ և գահակալած թագուհի։",
    fact: "Նրա պատմությունը կապված է Արշակունյաց Հայաստանի ուշ շրջանի հետ։"
  },
  {
    name: "Աշխեն",
    period: "IV դարի սկիզբ",
    icon: "🌸",
    color: "#e8a83c",
    role: "Տրդատ Գ-ի կին",
    info: "Աշխենը Տրդատ Գ թագավորի կինն էր։ Նրա անունը կապված է Հայաստանի քրիստոնեացման վաղ շրջանի արքունական պատմության հետ։",
    fact: "Աշխենը հիշատակվում է վաղ քրիստոնեական ավանդության մեջ։"
  },
  {
    name: "Կատրանիդե Ա",
    period: "X–XI դարերի սահմանագիծ",
    icon: "🏛️",
    color: "#7957c8",
    role: "Մշակույթի հովանավոր",
    info: "Կատրանիդե Ա-ն Գագիկ Ա Բագրատունու կինն էր։ Նրա անունը կապվում է Անիի Մայր տաճարի շինարարության ավարտի հետ՝ 1001 թվականին։",
    fact: "Նրա անունը հիշատակվում է Անիի Մայր տաճարի արձանագրության մեջ։"
  },
  {
    name: "Խոսրովանուշ",
    period: "X դար",
    icon: "🌺",
    color: "#31ad9c",
    role: "Մշակույթի հովանավոր",
    info: "Խոսրովանուշը Աշոտ Գ Ողորմածի կինն էր։ Նրա անունը կապվում է Սանահինի և Հաղպատի վանական համալիրների կառուցման հովանավորության հետ։",
    fact: "Հաղպատի և Սանահինի պատմության մեջ նրա անունը կարևոր տեղ ունի։"
  },
  {
    name: "Զաբել",
    period: "XIII դար",
    icon: "👸",
    color: "#f26b65",
    role: "Կիլիկիայի հայոց թագուհի",
    info: "Զաբելը Լևոն Բ-ի դուստրն էր։ Նա ժառանգեց Կիլիկյան Հայաստանի գահը 1219 թվականին և դարձավ հայոց պատմության նշանավոր կին գահակալներից մեկը։",
    fact: "Զաբելի գահակալությունը Կիլիկյան Հայաստանի պատմության կարևոր էջերից է։"
  },
  {
    name: "Սաթենիկ",
    period: "Հայկական ավանդազրույց",
    icon: "🌷",
    color: "#e8a83c",
    role: "Ավանդազրույցի կերպար",
    info: "Սաթենիկը հայտնի է Արտաշեսի և Սաթենիկի մասին հայկական վիպական ավանդությունից։ Նրան պետք է տարբերել փաստագրված պատմական գահակալներից։",
    fact: "Նրա մասին պատմությունը պահպանվել է հայկական վիպական ավանդության մեջ։"
  }
];

// ԲԱԺԻՆՆԵՐԻ ԿԱՌԱՎԱՐՈՒՄ

function showPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  document.getElementById("navigation").classList.remove("open");

  window.scrollTo({top: 0, behavior: "smooth"});
}

function toggleMenu() {
  document.getElementById("navigation").classList.toggle("open");
}

// ԹԱԳՈՒՀԻՆԵՐԻ ՔԱՐՏԵՐ

function renderQueens() {
  const container = document.getElementById("queen-list");

  container.innerHTML = queens.map((q, i) => `
    <div class="queen-card" style="border-top-color:${q.color}">
      <div class="queen-avatar">${q.icon}</div>
      <h3>${q.name}</h3>
      <p>${q.period}</p>
      <p>${q.role}</p>
      <button onclick="showQueen(${i})">Բացահայտել</button>
    </div>
  `).join("");
}

function showQueen(index) {
  const q = queens[index];

  document.getElementById("queen-details").innerHTML = `
    <div class="detail-box">
      <h2>${q.icon} ${q.name}</h2>
      <p><b>Ժամանակաշրջան՝</b> ${q.period}</p>
      <p><b>Պատմական դեր՝</b> ${q.role}</p>
      <p>${q.info}</p>
      <div class="notice">
        💡 Հետաքրքիր փաստ․ ${q.fact}
      </div>
    </div>
  `;

  document.getElementById("queen-details").scrollIntoView({
    behavior: "smooth"
  });
}

// ԺԱՄԱՆԱԿԱԳԻԾ

function renderTimeline() {
  document.getElementById("timeline-list").innerHTML =
    queens.map(q => `
      <div class="timeline-item">
        <h3>${q.name}</h3>
        <small>${q.period}</small>
        <p>${q.role}</p>
        <p>${q.info}</p>
      </div>
    `).join("");
}

// ԽԱՂԵՐ

function openGame(id, button) {
  document.querySelectorAll(".game-panel").forEach(panel => {
    panel.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");

  document.querySelectorAll(".game-tab").forEach(tab => {
    tab.classList.remove("selected");
  });

  button.classList.add("selected");
}

const quizQuestions = [
  {
    question: "Ո՞վ էր Տրդատ Գ թագավորի կինը։",
    answers: ["Աշխեն", "Զաբել", "Փառանձեմ"],
    correct: 0
  },
  {
    question: "Ո՞վ էր Արշակ Բ-ի կինը և Պապ թագավորի մայրը։",
    answers: ["Էրատո", "Փառանձեմ", "Խոսրովանուշ"],
    correct: 1
  },
  {
    question: "Ո՞ր թագուհու անունն է կապվում Անիի Մայր տաճարի հետ։",
    answers: ["Սաթենիկ", "Զարմանդուխտ", "Կատրանիդե Ա"],
    correct: 2
  },
  {
    question: "Ո՞վ ժառանգեց Կիլիկյան Հայաստանի գահը 1219 թվականին։",
    answers: ["Զաբել", "Աշխեն", "Էրատո"],
    correct: 0
  },
  {
    question: "Ո՞վ էր Աշոտ Գ Ողորմածի կինը։",
    answers: ["Փառանձեմ", "Խոսրովանուշ", "Սաթենիկ"],
    correct: 1
  }
];

let quizIndex = 0;
let quizScore = 0;

function renderQuiz() {
  const area = document.getElementById("quiz-area");

  if (quizIndex >= quizQuestions.length) {
    area.innerHTML = `
      <h2>🎉 Խաղն ավարտվեց</h2>
      <h3>Քո արդյունքը՝ ${quizScore}/${quizQuestions.length}</h3>
      <button class="primary-btn" onclick="restartQuiz()">Նորից խաղալ</button>
    `;
    return;
  }

  const q = quizQuestions[quizIndex];

  area.innerHTML = `
    <p>Հարց ${quizIndex + 1} / ${quizQuestions.length}</p>
    <h3>${q.question}</h3>
    ${q.answers.map((a, i) => `
      <button class="option-btn" onclick="answerQuiz(${i})">
        ${a}
      </button>
    `).join("")}
    <p id="quiz-feedback"></p>
  `;
}

function answerQuiz(index) {
  const q = quizQuestions[quizIndex];

  if (index === q.correct) {
    quizScore++;
    document.getElementById("quiz-feedback").textContent =
      "✅ Ճիշտ պատասխան։";
  } else {
    document.getElementById("quiz-feedback").textContent =
      "❌ Ճիշտ պատասխանը՝ " + q.answers[q.correct];
  }

  document.querySelectorAll("#quiz-area .option-btn").forEach(btn => {
    btn.disabled = true;
  });

  const next = document.createElement("button");
  next.className = "primary-btn";
  next.textContent = "Հաջորդ հարց →";
  next.onclick = () => {
    quizIndex++;
    renderQuiz();
  };

  document.getElementById("quiz-area").appendChild(next);
}

function restartQuiz() {
  quizIndex = 0;
  quizScore = 0;
  renderQuiz();
}

// ԳՏԻՐ ԶՈՒՅԳԸ

const pairs = [
  ["Էրատո", "Արտաշեսյան գահակալ"],
  ["Փառանձեմ", "Արշակ Բ-ի կին"],
  ["Աշխեն", "Տրդատ Գ-ի կին"],
  ["Զաբել", "Կիլիկիայի գահակալ"],
  ["Խոսրովանուշ", "Վանքերի հովանավոր"],
  ["Կատրանիդե Ա", "Անիի Մայր տաճար"]
];

let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let lockMemory = false;

function startMemory() {
  const cards = pairs.flatMap((pair, i) => [
    {text: pair[0], pair: i},
    {text: pair[1], pair: i}
  ]);

  memoryCards = cards.sort(() => Math.random() - 0.5);
  flippedCards = [];
  matchedPairs = 0;
  lockMemory = false;

  document.getElementById("memory-result").textContent = "";

  document.getElementById("memory-area").innerHTML =
    memoryCards.map((card, i) => `
      <button class="memory-card"
        id="memory-${i}"
        onclick="flipMemory(${i})">❔</button>
    `).join("");
}

function flipMemory(index) {
  if (lockMemory) return;

  const card = document.getElementById("memory-" + index);

  if (card.classList.contains("matched") ||
      flippedCards.includes(index)) return;

  card.textContent = memoryCards[index].text;
  card.classList.add("flipped");

  flippedCards.push(index);

  if (flippedCards.length === 2) {
    const [a, b] = flippedCards;

    if (memoryCards[a].pair === memoryCards[b].pair) {
      document.getElementById("memory-" + a).classList.add("matched");
      document.getElementById("memory-" + b).classList.add("matched");

      matchedPairs++;
      flippedCards = [];

      if (matchedPairs === pairs.length) {
        document.getElementById("memory-result").textContent =
          "🏆 Հրաշալի է։ Գտար բոլոր զույգերը։";
      }
    } else {
      lockMemory = true;

      setTimeout(() => {
        [a, b].forEach(i => {
          const el = document.getElementById("memory-" + i);
          el.textContent = "❔";
          el.classList.remove("flipped");
        });

        flippedCards = [];
        lockMemory = false;
      }, 900);
    }
  }
}

// ԳԱՂՏՆԻ ՀԱՆԵԼՈՒԿՆԵՐ

const riddles = [
  {
    question: "Ես Արշակ Բ-ի կինն եմ և Պապ թագավորի մայրը։ Ո՞վ եմ։",
    answer: "փառանձեմ"
  },
  {
    question: "Ես Կիլիկյան Հայաստանի գահը ժառանգեցի 1219 թվականին։ Ո՞վ եմ։",
    answer: "զաբել"
  },
  {
    question: "Ես Տրդատ Գ-ի կինն եմ։ Ո՞վ եմ։",
    answer: "աշխեն"
  },
  {
    question: "Իմ անունը կապված է Հաղպատի և Սանահինի հետ։ Ո՞վ եմ։",
    answer: "խոսրովանուշ"
  },
  {
    question: "Ես հայտնի եմ Արտաշեսի մասին ավանդազրույցից։ Ո՞վ եմ։",
    answer: "սաթենիկ"
  }
];

let riddleIndex = 0;

function nextRiddle() {
  riddleIndex = (riddleIndex + 1) % riddles.length;
  document.getElementById("riddle-answer").value = "";
  document.getElementById("riddle-result").textContent = "";
  renderRiddle();
}

function renderRiddle() {
  document.getElementById("riddle-question").textContent =
    riddles[riddleIndex].question;
}

function checkRiddle() {
  const answer = document.getElementById("riddle-answer")
    .value.trim().toLowerCase();

  if (answer === riddles[riddleIndex].answer) {
    document.getElementById("riddle-result").textContent =
      "🎉 Ճիշտ է։ Դու բացահայտեցիր գաղտնիքը։";
  } else {
    document.getElementById("riddle-result").textContent =
      "Փորձիր կրկին։ Ուշադիր կարդա հուշումը։";
  }
}

// ՑՈՒՑԱԴՐԱԿԱՆ ԱԲ ԶՐՈՒՅՑ

function sendMessage() {
  const input = document.getElementById("chat-input");
  const messages = document.getElementById("chat-messages");

  const question = input.value.trim().toLowerCase();
  if (!question) return;

  messages.innerHTML += `
    <div class="user-message">${escapeHTML(input.value)}</div>
  `;

  input.value = "";

  let response =
    "Այդ հարցի պատասխանը դեռ չունեմ։ Փորձիր հարցնել հայոց թագուհիների, նրանց ժամանակաշրջանի կամ պատմական գործունեության մասին։";

  if (question.includes("զաբել")) {
    response = queens[6].info;
  } else if (question.includes("փառանձեմ")) {
    response = queens[1].info;
  } else if (question.includes("աշխեն")) {
    response = queens[3].info;
  } else if (question.includes("խոսրովանուշ")) {
    response = queens[5].info;
  } else if (question.includes("էրատո")) {
    response = queens[0].info;
  } else if (question.includes("սաթենիկ")) {
    response = queens[7].info;
  } else if (question.includes("թագուհի")) {
    response = "Մեր հարթակում ներկայացված են հայոց պատմության տարբեր դարաշրջանների թագուհիներ և ավանդազրույցի կերպարներ։ Կարող ես ուսումնասիրել դրանցից յուրաքանչյուրին։";
  }

  setTimeout(() => {
    messages.innerHTML += `
      <div class="bot-message">${escapeHTML(response)}</div>
    `;
    messages.scrollTop = messages.scrollHeight;
  }, 350);

  messages.scrollTop = messages.scrollHeight;
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// ՄԵԿՆԱՐԿ

renderQueens();
renderTimeline();
renderQuiz();
startMemory();
renderRiddle();

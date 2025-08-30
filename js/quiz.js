const quizTitle = document.getElementById("quiz-title");
const questionNum = document.getElementById("questionNum"); //
const question = document.getElementById("question"); // The QUESTION
const inputAns = document.getElementById("input-answer");
const quizContent = document.querySelector(".quiz-content");
const questionContiner = document.querySelector(".question-container");
const body = document.body;
const quizBody = document.querySelector(".bodys");
const nextButton = document.getElementById("next");
const LbutZZ = document.getElementById("LbutZZ");
let score = 0;
let timeOut = false;
let quizCount = 0;
let endQuest = [];
let chosenTime = 0;
let gameFinish = false;
//Get the quiz TITLE and Display
let quizTit = localStorage.getItem("customLabel");

//Get the question and answer for this quiz title
let qAndA = JSON.parse(localStorage.getItem(`${quizTit}`));

//Check if answer is correct
function checkAns() {
  if (inputAns.value.toLowerCase() === qAndA[quizCount].answer.toLowerCase())
    return true;
  else return false;
}
const wholeD = document.querySelector(".wholeTimeContainer");
//Next Button Function
//Next Button Function
function next() {
  if (!gameFinish) {
    noneTimer = false;
    nextButton.style.pointerEvents = "none";
    let checkAnswer = checkAns();
    resetTime();
    if (checkAnswer) {
      console.log("corect");
      score++;
      body.style.backgroundColor = "#3C7A55";
    } else {
      console.log("wrong");
      body.style.backgroundColor = " #A93D3D ";
    }
    //Return back to original color
    setTimeout(function () {
      body.style.backgroundColor = "#19444A";
      time(chosenTime);
    }, 900);

    setTimeout(function () {
      quizContent.classList.add("exit");
    }, 700);
    endQuest.push(inputAns.value);
    if (quizCount < qAndA.length - 2) {
      quizCount++;
      //Transition to the next question
      setTimeout(function () {
        quizContent.classList.remove("exit");
        quizContent.classList.add("entrance");

        questionNum.textContent = `Question ${quizCount + 1}/${
          qAndA.length - 1
        }`;
        question.textContent = `${qAndA[quizCount].question}`;
        inputAns.value = "";
        inputAns.focus();
        nextButton.style.pointerEvents = "auto";
        time(chosenTime);
      }, 900);

      quizContent.classList.remove("entrance");
    } else {
      quizContent.classList.remove("exit");
      setTimeout(function () {
        quizContent.classList.add("entrance");
        resetTime();
        showScore();
      }, 1000);
      quizContent.classList.remove("entrance");
      gameFinish = true;
      console.log("GAMEMEMMEEMEM FINIIISH");
    }
  }
}

//Shuffle the array
function shuffle(array) {
  for (let i = qAndA.length - 2; i > 0; i--) {
    let random = Math.floor(Math.random() * (i + 1));

    [array[i], array[random]] = [array[random], array[i]];
  }
}

//timer function
const timer = document.getElementById("timer");
const timerLeft = document.getElementById("timer-left");
const timeCount = document.getElementById("timeCount");
let startTimer;
let noneTimer = false;

// Set the desired duration in seconds
// You can change this value for different durations
const totalWidth = timer.clientWidth;

function time(timerDuration) {
  if (!noneTimer) {
    let totalDuration = timerDuration;
    const increment = totalWidth / ((totalDuration * 1000) / 19); // Calculate increment based on the total duration
    let startTime = new Date();
    let timerLeftWidth = 0; // Initialize timerLeft width
    noneTimer = true; // Timer is active
    startTimer = setInterval(timeBar, 19);

    function timeBar() {
      let now = new Date();
      let elapsed = now - startTime;
      let seconds = Math.floor((elapsed / 1000) % 60);

      if (timerLeft.clientWidth < timer.clientWidth) {
        timerLeftWidth += increment;
        timerLeft.style.width = timerLeftWidth + "px"; // Set new width
        timeCount.textContent = `${totalDuration - seconds}`;
      } else {
        timerLeft.style.width = totalWidth + "px";
        clearInterval(startTimer);
        noneTimer = false; // Timer has ended
        timeOut = true;

        if (!gameFinish) {
          // Call next only if not already advancing
          if (qAndA[qAndA.length - 1].quizType === "type") {
            next();
          } else {
            nextMulti();
          }
        }
      }
    }
  }
}

//Reset Timer
function resetTime() {
  clearInterval(startTimer);
  console.log("resetTime");
  setTimeout(function () {
    timerLeft.style.width = "0px"; // Reset timerLeft width
    timeCount.textContent = "0";
  }, 900);
}

const ansT = document.querySelector(".ansT");
let showCardNum = true;
const scoreDiv = document.querySelector(".scoreDiv");
function showScore() {
  wholeD.style.display = "none";
  const titleRes = document.querySelector(".title"); //Below
  const yourScoreP = document.querySelector(".yScoreP"); //Below
  console.log("score mo ay" + score);
  console.log(`kahaba:  ${qAndA.length - 1}`);
  yourScoreP.textContent = `Your Score is ${score} out of ${qAndA.length - 1}`;

  titleRes.textContent = quizTit;
  questionContiner.style.border = "none";

  quizContent.classList.add("quiz-hide");

  scoreDiv.style.display = "block";
  scoreDiv.classList.remove("exit");
  scoreDiv.classList.add("entrance");
  const scoreCircle = document.querySelector(".score-circle"); //Circle
  const scoreValue = document.querySelector(".score-value"); //Score inside the cirlce
  let progressStart = 0;
  let progressEnd = Math.round((score / (qAndA.length - 1)) * 100);
  let speed = 25;
  let circleInterval;

  //The circle bar that tracks your SCORE
  setTimeout(function () {
    circleInterval = setInterval(fill, speed);
  }, 500);

  function fill() {
    console.log(progressStart);

    if (progressStart == progressEnd) {
      console.log("tapos ma");
      clearInterval(circleInterval);
    } else {
      progressStart++;
      scoreCircle.style.background = `conic-gradient(teal ${
        progressStart * 3.6
      }deg, Ivory 10deg)`;
      scoreValue.textContent = `${progressStart}%`;
    }
  }

  /*
  quizContent.style.backgroundColor = "rgb(189,174,154)";
  quizContent.style.borderStyle = "solid";
  quizContent.style.borderRadius = "20px";
  quizContent.style.boxShadow = "0px 8px 15px rgba(0, 0, 0, 0.5)";
  quizContent.style.borderWidth = "5px";
  */

  //View Answers button
  const viewAns = document.getElementById("viewAns");
  viewAns.onclick = function () {
    //Transition
    scoreDiv.classList.remove("entrance");
    scoreDiv.classList.add("exit");

    setTimeout(function () {
      scoreDiv.style.display = "none";
    }, 400);

    //Show of CARDS
    showCards();
  };
}

let numofQuizRes = true;
//Show of cards at the end function
function showCards() {
  const Ldiv = document.getElementById("Ldiv");

  let viewContainer = document.querySelector(".viewAns-container");
  viewContainer.style.display = "block";

  if (numofQuizRes) {
    let viewAnsTop = document.createElement("div");
    viewAnsTop.classList.add("viewAns-top");

    let titleV = document.createElement("p");
    titleV.classList.add("titleV");
    titleV.textContent = quizTit;

    viewAnsTop.appendChild(titleV);

    //Quiz result back button
    let buttonsDiv = document.createElement("div");

    let backDiv = document.createElement("div");
    backDiv.classList.add("button-container-cancel");
    backDiv.id = "bDiv";

    let backBut = document.createElement("button");
    backBut.classList.add("cancel-button");
    backBut.id = "backBut";
    backBut.textContent = "Quiz Result";
    backBut.onclick = function () {
      numofQuizRes = false;

      viewContainer.classList.remove("entrance");
      viewContainer.classList.add("exit");

      viewContainer.style.display = "none";
      scoreDiv.classList.remove("exit");
      showScore();
    };

    backDiv.appendChild(backBut);

    let retDiv = document.createElement("div");
    retDiv.classList.add("button-container-cancel");
    retDiv.id = "retryVDiv";

    let retBut = document.createElement("button");
    retBut.classList.add("cancel-button");
    retBut.id = "retryV";
    retBut.textContent = "Retry";
    retBut.onclick = function () {
      reloadPage();
    };

    retDiv.appendChild(retBut);

    buttonsDiv.classList.add("buttonsDiv");
    buttonsDiv.appendChild(backDiv);
    buttonsDiv.appendChild(retDiv);

    viewAnsTop.appendChild(buttonsDiv);

    viewContainer.appendChild(viewAnsTop);

    let viewAnsBot = document.createElement("div");
    viewAnsBot.classList.add("viewAns-bottom");

    for (let i = 0; i < qAndA.length - 1; i++) {
      //Bottom part

      let ansContainer = document.createElement("div");
      ansContainer.classList.add("ans-container");

      let questi = document.createElement("p");
      questi.classList.add("quest");
      questi.textContent = `Question #${i + 1}`;

      let ansBelow = document.createElement("div");
      ansBelow.classList.add("ans-con-below");

      let ansQ = document.createElement("p");
      ansQ.classList.add("ans-quest");
      ansQ.textContent = qAndA[i].question;

      let corA = document.createElement("p");
      corA.classList.add("cor-ans");
      if (qAndA[qAndA.length - 1].quizType === "multiple choice") {
        corA.textContent = `Correct Answer: ${qAndA[i].correct}`;
        if (qAndA[i].correct === endQuest[i])
          ansContainer.style.backgroundColor = "#3C7A55";
      } else {
        corA.textContent = `Correct Answer: ${qAndA[i].answer}`;
        if (qAndA[i].answer.toLowerCase() === endQuest[i].toLowerCase())
          ansContainer.style.backgroundColor = "#3C7A55";
      }

      let yourA = document.createElement("p");
      yourA.classList.add("your-ans");
      yourA.textContent = `Your Answer: ${endQuest[i]}`;
      if (qAndA[qAndA.length - 1].quizType === "multiple choice") {
        if (qAndA[i].correct === endQuest[i]) {
          yourA.style.backgroundColor = "#00A76D";
          yourA.style.color = "#F9FDED";
        }
      } else {
        if (qAndA[i].answer.toLowerCase() === endQuest[i].toLowerCase()) {
          yourA.style.backgroundColor = "#00A76D";
          yourA.style.color = "#F9FDED";
        }
      }

      //Questions Append
      ansBelow.appendChild(ansQ);
      ansBelow.appendChild(corA);
      ansBelow.appendChild(yourA);

      ansContainer.appendChild(questi);
      ansContainer.appendChild(ansBelow);

      viewAnsBot.appendChild(ansContainer);
    }
    viewContainer.appendChild(viewAnsBot);
  }
}

//POPUP FUNCTIONS
const popup = document.querySelector(".popup-container");
const popDel = document.getElementById("popdel");
const popcan = document.getElementById("popcan");

function popL() {
  popup.style.display = "block";
  quizContent.style.opacity = "0.1";
}
function popHideL() {
  popup.style.display = "none";
  quizContent.style.opacity = "1";
}

LbutZZ.onclick = function () {
  popL();
  popDel.onclick = function () {
    window.location.href = "../main.html";
  };
  popcan.onclick = function () {
    popHideL();
    //popup.classList.add("popAnim-hide");
    /*setTimeout(function () {
      popHideL();
      popup.classList.remove("popAnim-hide");
    }, 1000);*/
  };
};

//Function for multiple choice
function multipleChoice() {
  let yourAns = "";

  let multDiv = document.createElement("div");
  multDiv.id = "multDiv";

  //Shuffle array
  shuffle(qAndA);

  //Shuffle answers
  for (let i = 3; i > 0; i--) {
    let random = Math.floor(Math.random() * (i + 1));

    [qAndA[quizCount].answer[i], qAndA[quizCount].answer[random]] = [
      qAndA[quizCount].answer[random],
      qAndA[quizCount].answer[i],
    ];
  }

  let choice1 = document.createElement("button");
  choice1.classList.add("start-button");
  choice1.classList.add("choices");

  choice1.textContent = `${qAndA[quizCount].answer[0]}`;

  let choice1Div = document.createElement("div");
  choice1Div.classList.add("button-container-start");
  choice1Div.appendChild(choice1);

  let choice2 = document.createElement("button");
  choice2.classList.add("start-button");
  choice2.classList.add("choices");
  choice2.textContent = `${qAndA[quizCount].answer[1]}`;

  let choice2Div = document.createElement("div");
  choice2Div.classList.add("button-container-start");
  choice2Div.appendChild(choice2);

  let choice3 = document.createElement("button");
  choice3.classList.add("start-button");
  choice3.classList.add("choices");
  choice3.textContent = `${qAndA[quizCount].answer[2]}`;

  let choice3Div = document.createElement("div");
  choice3Div.classList.add("button-container-start");
  choice3Div.appendChild(choice3);

  let choice4 = document.createElement("button");
  choice4.classList.add("start-button");
  choice4.classList.add("choices");
  choice4.textContent = `${qAndA[quizCount].answer[3]}`;

  let choice4Div = document.createElement("div");
  choice4Div.classList.add("button-container-start");
  choice4Div.appendChild(choice4);

  //Correct Ans

  multDiv.appendChild(choice1Div);
  multDiv.appendChild(choice2Div);
  multDiv.appendChild(choice3Div);
  multDiv.appendChild(choice4Div);

  //Next button in multiple choice
  let nextMultDiv = document.createElement("div");
  nextMultDiv.classList.add("button-container-next");

  let nextMultBut = document.createElement("button");

  nextMultBut.classList.add("next-button");
  nextMultBut.id = "nextButId";
  nextMultBut.textContent = "Next >>";

  nextMultBut.style.gridColumn = "span 2";
  nextMultDiv.appendChild(nextMultBut);

  multDiv.appendChild(nextMultDiv);

  quizContent.appendChild(multDiv);

  //Change color of buttons when clicked
  let buttonChoices = multDiv.querySelectorAll(".choices");
  buttonChoices.forEach((buttons) => {
    buttons.addEventListener("click", () => {
      buttonChoices.forEach((b) => {
        b.style.backgroundColor = "";
        b.style.boxShadow = "";
        b.style.color = "";
      });

      buttons.style.backgroundColor = "#00A76D";
      buttons.style.boxShadow = "0px 8px 3px #038f5e";
      buttons.style.color = "#F9FDED";
      yourAns = buttons.textContent;
    });
  });

  nextMultBut.onclick = function () {
    nextMulti(yourAns);
    yourAns = "";
    console.log(yourAns);
  };
}
function nextMulti(yourAns) {
  if (!gameFinish) {
    endQuest.push(yourAns);
    let nextButtonId = document.getElementById("nextButId");
    nextButtonId.style.pointerEvents = "none";
    resetTime();
    let buttonChoices = multDiv.querySelectorAll(".choices");
    let checkAnswer = checkAnsMult(yourAns);
    if (checkAnswer) {
      console.log("corect");
      score++;
      body.style.backgroundColor = "#3C7A55";
    } else {
      console.log("wrong");
      body.style.backgroundColor = " #A93D3D ";
    }

    buttonChoices.forEach((buttons) => {
      if (buttons.textContent === qAndA[quizCount].correct) {
        buttons.style.backgroundColor = "#00A76D";
        buttons.style.boxShadow = "0px 8px 3px #038f5e";
        buttons.style.color = "#F9FDED";
      }

      if (yourAns === buttons.textContent) {
        if (buttons.textContent === qAndA[quizCount].correct) {
          buttons.style.backgroundColor = "#00A76D";
          buttons.style.boxShadow = "0px 8px 3px #038f5e";
          buttons.style.color = "#F9FDED";
        } else {
          buttons.style.backgroundColor = "#D5456C";
          buttons.style.boxShadow = "0px 8px 3px #95304B";
          buttons.style.color = "#F9FDED";
        }
      }
      buttons.style.pointerEvents = "none";
    });

    //Return back to original color
    setTimeout(function () {
      body.style.backgroundColor = "#19444A";
    }, 1400);

    setTimeout(function () {
      quizContent.classList.add("exit");
      time(chosenTime);
    }, 1200);

    if (quizCount < qAndA.length - 2) {
      //Transition to the next question
      setTimeout(function () {
        buttonChoices.forEach((but) => {
          but.style.pointerEvents = "auto";
          nextButtonId.style.pointerEvents = "auto";
        });

        quizContent.classList.remove("exit");
        quizContent.classList.add("entrance");
        quizCount++;
        questionNum.textContent = `Question ${quizCount + 1}/${
          qAndA.length - 1
        }`;
        question.textContent = `${qAndA[quizCount].question}`;

        //Shuffle multiple choice

        for (let i = 3; i > 0; i--) {
          let random = Math.floor(Math.random() * (i + 1));

          [qAndA[quizCount].answer[i], qAndA[quizCount].answer[random]] = [
            qAndA[quizCount].answer[random],
            qAndA[quizCount].answer[i],
          ];
        }

        const buttonChoice = document.querySelectorAll(".choices");
        for (let i = 0; i < 4; i++) {
          buttonChoice[i].textContent = qAndA[quizCount].answer[i];
        }
        buttonChoice.forEach((button) => {
          button.style.backgroundColor = "";
          button.style.boxShadow = "";
          button.style.color = "";
        });
      }, 1400);
      quizContent.classList.remove("entrance");
    } else {
      setTimeout(function () {
        quizContent.classList.remove("exit");
        quizContent.classList.add("entrance");
        resetTime();
        showScore();
      }, 1400);
      quizContent.classList.remove("entrance");
    }
  }
}

function checkAnsMult(yourAnswer) {
  if (yourAnswer === qAndA[quizCount].correct) {
    console.log("correct");
    return true;
  } else {
    console.log("false");
    return false;
  }
}

const startQ = document.getElementById("start-quiz");
const customC = document.getElementById("custom");

const timeType = document.querySelector(".time-type-container");

const wholeT = document.querySelector(".whole");
const perT = document.querySelector(".per");
const pInBelow = perT.querySelectorAll("p");

const pInBelowW = wholeT.querySelectorAll("p");

const labelInBelow = wholeT.querySelectorAll("label");
const labelInBelowP = perT.querySelectorAll("label");

const customCW = document.getElementById("customW");

const customWrap = perT.querySelector(".custom-wrap");
const customWrapW = wholeT.querySelector(".custom-wrap");
let cTimeW = 0;
let secW = 0;
let perQ = true;

let hasWholeT = true;
var pQd = document.querySelector("#pQd");
const cC = document.querySelector(".cC");

const addTimerTitle = document.querySelector(".add-timer-title");

//Start of the page. ADD TIMER SCREEN
function addTimer() {
  addTimerTitle.textContent = quizTit;
  let typeClick = timeType.querySelectorAll("p");

  typeClick[0].addEventListener("click", function () {
    // Get the computed font size of typeClick[0]

    // Check if the font size is not 30px

    wholeT.style.display = "none";
    perT.style.display = "grid";

    pQd.classList.remove("goRight");
    pQd.classList.add("goLeft");

    perQ = true;
    console.log(perQ);
  });
  typeClick[1].addEventListener("click", function () {
    wholeT.style.display = "grid";
    perT.style.display = "none";

    cC.style.backgroundColor = "#00afc6";

    perQ = false;
    pQd.classList.remove("goLeft");
    pQd.classList.add("goRight");

    console.log(perQ);
  });

  //WHOLE QUIZ TIMER

  quizContent.classList.add("quiz-hide");
  const inputsW = wholeT.querySelectorAll("input");
  inputsW.forEach((check) => {
    check.addEventListener("click", selectedValW);
  });

  function selectedValW() {
    hasWholeT = false;
    customCW.style.color = "gray";
    let selectedRadio = wholeT.querySelector('input[name="timeW"]:checked');
    customWrapW.style.borderColor = "gray";
    if (!perQ) {
      if (selectedRadio) {
        if (selectedRadio.value === "1") {
          customCW.value = 1;
          cTimeW = 0;
          secW = 0;
          hasWholeT = true;

          pInBelowW.forEach((ps, index) => {
            if (index !== 0) {
              ps.style.color = "white";
            } else {
              ps.style.color = "black";
            }
          });
          labelInBelow.forEach((bord, index) => {
            if (index !== 0) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
        if (selectedRadio.value === "2") {
          customCW.value = 1;
          console.log("1 min");
          hasWholeT = false;
          cTimeW = 1;
          secW = 0;
          pInBelowW.forEach((ps, index) => {
            if (index !== 1) ps.style.color = "white";
            else ps.style.color = "black";
          });
          labelInBelow.forEach((bord, index) => {
            if (index !== 1) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
        if (selectedRadio.value === "3") {
          customCW.value = 1;
          hasWholeT = false;
          console.log("5 mins");
          cTimeW = 5;
          secW = 0;

          pInBelowW.forEach((ps, index) => {
            if (index !== 2) ps.style.color = "white";
            else ps.style.color = "black";
          });
          labelInBelow.forEach((bord, index) => {
            if (index !== 2) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
      }
    }
  }
  const radiosW = document.querySelectorAll('input[name="timeW"]');
  const arrowW = wholeT.querySelectorAll(".arrow");

  arrowW[0].addEventListener("click", function () {
    hasWholeT = false;
    customCW.style.color = "black";
    pInBelowW.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "white";
      else ps.style.color = "black";
    });
    labelInBelow.forEach((lab) => {
      lab.style.borderColor = "gray";
    });
    customWrapW.style.borderColor = "black";

    cTimeW = customCW.value++ + 1;
    radiosW.forEach((radio) => {
      radio.checked = false;
    });
  });
  arrowW[1].addEventListener("click", function () {
    hasWholeT = false;
    customCW.style.color = "black";
    pInBelowW.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "white";
      else ps.style.color = "black";
    });
    labelInBelow.forEach((lab) => {
      lab.style.borderColor = "gray";
    });
    customWrapW.style.borderColor = "black";

    if (customCW.value != 1) cTimeW = customCW.value-- - 1;

    radiosW.forEach((radio) => {
      radio.checked = false;
    });
  });

  customCW.addEventListener("click", function () {
    hasWholeT = false;
    customCW.style.color = "black";
    customWrapW.style.borderColor = "black";
    pInBelowW.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "white";
      else ps.style.color = "black";
    });

    radiosW.forEach((radio) => {
      customCW.value = "";
      labelInBelow.forEach((lab) => {
        lab.style.borderColor = "gray";
      });
      radio.checked = false;
    });
  });

  customCW.addEventListener("input", function () {
    cTimeW = customCW.value;

    console.log(cTimeW);
  });

  //PER QUESTION TIMER
  let cTime;
  quizContent.classList.add("quiz-hide");
  const inputs = perT.querySelectorAll("input");
  inputs.forEach((check) => {
    check.addEventListener("click", selectedVal);
  });

  function selectedVal() {
    customC.style.color = "gray";
    let selectedRadio = document.querySelector('input[name="time"]:checked');
    customWrap.style.borderColor = "gray";
    if (perQ) {
      if (selectedRadio) {
        if (selectedRadio.value === "1") {
          customC.value = 1;
          cTime = 0;
          noneTimer = true;
          pInBelow.forEach((ps, index) => {
            if (index !== 0) {
              ps.style.color = "gray";
            } else {
              ps.style.color = "black";
            }
          });
          labelInBelowP.forEach((bord, index) => {
            if (index !== 0) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
        if (selectedRadio.value === "2") {
          customC.value = 1;
          console.log("15s");
          noneTimer = false;
          cTime = 15;
          pInBelow.forEach((ps, index) => {
            if (index !== 1) ps.style.color = "gray";
            else ps.style.color = "black";
          });
          labelInBelowP.forEach((bord, index) => {
            if (index !== 1) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
        if (selectedRadio.value === "3") {
          customC.value = 1;
          chosenTime = 30;
          console.log("30s");
          cTime = 30;
          noneTimer = false;
          pInBelow.forEach((ps, index) => {
            if (index !== 2) ps.style.color = "gray";
            else ps.style.color = "black";
          });
          labelInBelowP.forEach((bord, index) => {
            if (index !== 2) bord.style.borderColor = "gray";
            else bord.style.borderColor = "black";
          });
        }
      }
    }
  }
  const radios = document.querySelectorAll('input[name="time"]');
  const arrow = perT.querySelectorAll(".arrow");

  arrow[0].addEventListener("click", function () {
    console.log("arrow per");
    customC.style.color = "black";
    pInBelow.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "gray";
      else ps.style.color = "black";
    });
    labelInBelowP.forEach((lab) => {
      lab.style.borderColor = "gray";
    });
    customWrap.style.borderColor = "black";
    noneTimer = false;
    cTime = customC.value++ + 1;
    radios.forEach((radio) => {
      radio.checked = false;
    });
  });
  arrow[1].addEventListener("click", function () {
    customC.style.color = "black";
    pInBelow.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "gray";
      else ps.style.color = "black";
    });
    labelInBelowP.forEach((lab) => {
      lab.style.borderColor = "gray";
    });
    customWrap.style.borderColor = "black";
    noneTimer = false;
    if (customC.value != 1) cTime = customC.value-- - 1;

    radios.forEach((radio) => {
      radio.checked = false;
    });
  });

  customC.addEventListener("click", function () {
    customC.style.color = "black";
    customWrap.style.borderColor = "black";
    pInBelow.forEach((ps, index) => {
      if (index !== 3) ps.style.color = "gray";
      else ps.style.color = "black";
    });
    noneTimer = false;
    radios.forEach((radio) => {
      radio.checked = false;
      customC.value = "";
      labelInBelowP.forEach((lab) => {
        lab.style.borderColor = "gray";
      });
    });
  });

  customC.addEventListener("input", function () {
    cTime = customC.value;

    console.log(cTime);
  });

  startQ.onclick = function () {
    let countP = document.getElementById("countP");
    const addTimer = document.querySelector(".addTimer-container");
    const countdown = document.querySelector(".countdown");
    chosenTime = cTime;
    console.log(chosenTime);
    addTimer.style.display = "none";
    countdown.style.display = "flex";
    countP.textContent = "3";
    console.log(hasWholeT);

    let countdownValue = 2; // Start from 3

    let count = setInterval(countD, 1000);

    function countD() {
      countP.textContent = countdownValue; // Display the current countdown value

      if (countdownValue === 0) {
        clearInterval(count); // Stop the countdown at 1
        countP.textContent = "START!";

        wholeQuizTime(cTimeW, secW, hasWholeT);
        setTimeout(function () {
          countdown.classList.add("exit");

          setTimeout(function () {
            countdown.style.display = "none";
            startGame();
            wholeD.style.display = "block";
          }, 400);
        }, 1400);
      } else {
        countdownValue--; // Decrease the countdown value
      }
    }
  };
}

const wholeTime = document.querySelector(".wholeTime");

// Dynamic wholeQuizTime function with startMinutes and startSeconds
function wholeQuizTime(startMinutes, startSeconds, hasWholeT) {
  let countdownValue = startMinutes * 60 + startSeconds; // Convert to total seconds from minutes and seconds
  let count = setInterval(countD, 1000);

  function countD() {
    // Calculate minutes and seconds from the countdown value
    let minutes = Math.floor(countdownValue / 60);
    let seconds = countdownValue % 60;

    // Display the current countdown value in mm:ss format
    wholeTime.textContent = minutes + ":" + (seconds < 10 ? "0" : "") + seconds;

    if (countdownValue === 0) {
      if (!hasWholeT) {
        gameFinish = true;
        clearInterval(count); // Stop the countdown at 0
        resetTime(); // Assuming resetTime is a function you want to call
        body.style.backgroundColor = "#A93D3D"; // Change background color
        setTimeout(function () {
          showScore(); // Assuming showScore is a function to display the score
          body.style.backgroundColor = "#19444A"; // Reset background color
        }, 1200); // Time before resetting background color
      }
    } else {
      countdownValue--; // Decrease the countdown value by 1 second
    }
  }
}

function startGame() {
  const inputAnsC = document.querySelector(".input-answer-container");
  quizContent.classList.remove("quiz-hide");

  quizTitle.textContent = `${quizTit}`;

  //Get the length number of Questions and Display
  let questNum = qAndA.length - 1;
  questionNum.textContent = `Question 1/${questNum}`;

  let qType = qAndA[qAndA.length - 1].quizType;

  time(chosenTime);

  if (qType == "multiple choice") {
    inputAnsC.remove();
    multipleChoice();
  } else {
    //Shuffle the questions

    shuffle(qAndA);
  }

  //Display the question
  question.textContent = `${qAndA[quizCount].question}`;
}

function reloadPage() {
  window.location.reload();
}

window.onload = function () {
  score = 0;

  localStorage.setItem("complete", "false");

  addTimer();

  quizCount = 0;
  //Display the quiz Title
};

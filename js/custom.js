const divQcontainer = document.getElementById("divsQ-container");
const addButton = document.querySelector(".button-container-add");
const qDiv = document.querySelector(".questionDiv");
const aDiv = document.querySelector(".answerDiv");
const delButton = document.querySelector(".button-container-delete");
const delBut = document.getElementById("delBut");
const drops = document.querySelector(".drop-container-hide");
const topEnterLabel = document.querySelector(".top-main-container");
const head = document.querySelector(".header");
let createCount = 0;

function goHome() {
  window.location.href = "../main.html";
}

//Type answer type quiz function
function newQ() {
  createCount++;

  //Make the question div
  let questionDiv = document.createElement("div");
  questionDiv.classList.add("questionDiv");

  //Make the answer div
  let answerDiv = document.createElement("div");
  answerDiv.classList.add("answerDiv");

  //Make the P element for question div
  let questionP = document.createElement("p");
  questionP.classList.add("question-count");
  questionP.textContent = `Enter Question #${createCount}`;
  questionDiv.appendChild(questionP);

  let answerP = document.createElement("p");
  answerP.classList.add("answer-count");
  answerP.textContent = `Enter Answer #${createCount}`;
  answerDiv.appendChild(answerP);

  //Make the QUESTION input
  let questionInp = document.createElement("textarea");
  questionInp.classList.add("question-input");
  questionInp.required = true;
  questionInp.placeholder = "Enter the question here";

  questionDiv.appendChild(questionInp);
  questionInp.addEventListener("input", function () {
    if (questionInp.value != "") {
      questionDiv.style.backgroundColor = "teal";
      questionP.style.color = "white"; // Change the background of the new questionDiv
    } else {
      questionDiv.style.backgroundColor = "lightgray";
      questionP.style.color = "black"; // Change the background of the new questionDiv
    }
  });
  //Make the ANSWER input
  let answerInp = document.createElement("textarea");
  answerInp.classList.add("answer-input");
  answerInp.required = true;
  answerInp.placeholder = "Enter the answer here";
  answerDiv.appendChild(answerInp);
  //Check if answer Input has value
  answerInp.addEventListener("input", function () {
    if (answerInp.value != "") {
      answerDiv.style.backgroundColor = "teal";
      answerP.style.color = "white"; // Change the background of the new questionDiv
    } else {
      answerDiv.style.backgroundColor = "lightgray";
      answerP.style.color = "black"; // Change the background of the new questionDiv
    }
  });

  //Make the ADD Button
  let buttonDiv = document.createElement("div");
  buttonDiv.classList.add("button-container-add");
  buttonDiv.id = "adDiv";

  //Make the delete button

  let delDiv = document.createElement("div");
  delDiv.classList.add("button-container-delete");
  delDiv.id = "xCreateDiv";

  let buttonAdd = document.createElement("button");
  buttonAdd.classList.add("add-button");
  buttonAdd.id = "adBut";
  buttonAdd.textContent = "Add";
  buttonAdd.onclick = function () {
    buttonDiv.remove();

    newQ();
  };

  buttonDiv.style.gridColumn = "span 2";
  buttonDiv.appendChild(buttonAdd);

  //MAKE THE AUTOFILL BUTTON USING API
  let aiButtonDiv = document.createElement("div");
  aiButtonDiv.classList.add("button-container-plus");
  buttonDiv.style.gridColumn = "span 3";

  let aiButton = document.createElement("button");
  aiButton.classList.add("plus-button");
  aiButton.textContent = "Auto Fill";

  //API function
  aiButton.onclick = async function () {
    const autoQuest = await autoQuestion();
    questionInp.textContent = autoQuest[0];
    answerInp.textContent = autoQuest[1];
  };
  let delButton = document.createElement("button");
  delButton.classList.add("delete-button");
  delButton.textContent = "Delete";
  delButton.id = "delButs";
  delButton.onclick = function () {
    //DELETE BUTTON function
    pops();
    popDels.onclick = function () {
      // If the delete button was pressed

      questionDiv.classList.toggle("deleteAnim");
      answerDiv.classList.toggle("deleteAnim");
      aiButtonDiv.classList.toggle("deleteAnim");
      setTimeout(function () {
        console.log("eto");
        questionDiv.remove();
        answerDiv.remove();
        aiButtonDiv.remove();

        updates();
      }, 500);

      popHides();
      console.log("omsim");
    };
    popcans.onclick = function () {
      popHides();
    };
  };

  aiButtonDiv.appendChild(aiButton);

  delDiv.appendChild(delButton);
  answerDiv.appendChild(delDiv);
  //APPEND the elements in the main div container
  divQcontainer.appendChild(questionDiv);
  divQcontainer.appendChild(answerDiv);
  divQcontainer.appendChild(aiButtonDiv);

  divQcontainer.appendChild(buttonDiv);
}

//CHANGING THE DIV LABEL IN MAIN CONTENT HTML FILE

const backButton = document.getElementById("back-button"); //GET THE ID OF THE BACK BUTTON
const label = document.getElementById("label");

function del() {
  pops();
  popDels.onclick = function () {
    // If the delete button was pressed
    questionDiv.classList.toggle("deleteAnim");
    answerDiv.classList.toggle("deleteAnim");
    setTimeout(function () {
      questionDiv.remove();
      answerDiv.remove();
      updates();
    }, 500);

    popHides();
    console.log("re");
  };
  popcans.onclick = function () {
    popHides();
  };
}
function updates() {
  let questionDivs = divQcontainer.querySelectorAll(".questionDiv");
  let answerDivs = divQcontainer.querySelectorAll(".answerDiv");

  for (let i = 0; i < questionDivs.length; i++) {
    let questionP = questionDivs[i].querySelector("p");
    questionP.textContent = `Enter Question #${i + 1}`;
  }

  for (let i = 0; i < answerDivs.length; i++) {
    let answerP = answerDivs[i].querySelector("p");
    answerP.textContent = `Enter Answer #${i + 1}`;
  }
  createCount = questionDivs.length;
}

//POPUP FUNCTIONS
const popup = document.querySelector(".popup-container");
const popDels = document.getElementById("popdels");
const popcans = document.getElementById("popcans");

function pops() {
  popup.style.display = "block";
  divQcontainer.style.opacity = "0.2";
  divQcontainer.style.pointerEvents = "none";
  drops.style.pointerEvents = "none";
  drops.style.opacity = "0.2";
  topEnterLabel.style.opacity = "0.2";
  topEnterLabel.style.pointerEvents = "none";
  head.style.pointerEvents = "none";
}
function popHides() {
  popup.style.display = "none";
  divQcontainer.style.opacity = "1";
  divQcontainer.style.pointerEvents = "auto";
  drops.style.pointerEvents = "auto";
  drops.style.opacity = "1";
  topEnterLabel.style.opacity = "1";
  topEnterLabel.style.pointerEvents = "auto";
  head.style.pointerEvents = "auto";
}

//POPUP CONFIRM
const popupCon = document.querySelector(".confirmPop-container");
const okButton = document.getElementById("okButton");

function popsC() {
  popupCon.style.display = "block";
  divQcontainer.style.opacity = "0.2";
  divQcontainer.style.pointerEvents = "none";
  drops.style.pointerEvents = "none";
  drops.style.opacity = "0.2";
  topEnterLabel.style.opacity = "0.2";
  topEnterLabel.style.pointerEvents = "none";
  head.style.pointerEvents = "none";
}
function popHidesC() {
  popupCon.style.display = "none";
  divQcontainer.style.opacity = "1";
  divQcontainer.style.pointerEvents = "auto";
  drops.style.opacity = "1";
  drops.style.pointerEvents = "auto";
  topEnterLabel.style.opacity = "1";
  topEnterLabel.style.pointerEvents = "auto";
  head.style.pointerEvents = "auto";
}

//POPUP Create
const popupCreate = document.querySelector(".popup-container-create");
const conf = document.getElementById("conf");
const canc = document.getElementById("canc");

function popsCr() {
  popupCreate.style.display = "block";
  divQcontainer.style.opacity = "0.2";
  divQcontainer.style.pointerEvents = "none";
  drops.style.pointerEvents = "none";
  drops.style.opacity = "0.2";
  topEnterLabel.style.opacity = "0.2";
  topEnterLabel.style.pointerEvents = "none";
  head.style.pointerEvents = "none";
}
function popHidesCr() {
  popupCreate.style.display = "none";
  divQcontainer.style.opacity = "1";
  divQcontainer.style.pointerEvents = "auto";
  drops.style.opacity = "1";
  drops.style.pointerEvents = "auto";
  topEnterLabel.style.opacity = "1";
  topEnterLabel.style.pointerEvents = "auto";
  head.style.pointerEvents = "auto";
}

//LAST

//SUBMIT BUTTON
backButton.onclick = function () {
  let labelArrs = JSON.parse(localStorage.getItem("labelArr")) || [];

  //Check if the label has duplicate
  let checkLabel = labelArrs.includes(label.value);
  console.log(`Label has duplicate: ${checkLabel}`);

  //Check if textareas has value
  let hasValue = hasContent();
  console.log(`Textarea has value: ${hasValue}`);

  //Check if label input has value and if label has no duplicate and textarea has value
  if (label.value !== "" && !checkLabel && hasValue) {
    popsCr(); //POPUP
    conf.onclick = function () {
      //Return to main html file when clicked

      //Store the input value in an array
      let labelArrs = JSON.parse(localStorage.getItem("labelArr")) || [];

      labelArrs.push(label.value);

      //Store in the array
      localStorage.setItem("labelArr", JSON.stringify(labelArrs));

      //Store the value in textarea to JSON
      let divCustom = divQcontainer.querySelectorAll(
        ".questionDiv, .answerDiv"
      );

      let emptyArray = [];
      //If the quiz type checked is TYPE
      if (localStorage.getItem("quizType") === "type") {
        for (let i = 0; i < divCustom.length; i++) {
          if (i % 2 === 0) {
            let qText = divCustom[i].querySelector("textarea").value;
            emptyArray.push({ question: qText, answer: "" });
          } else {
            let aText = divCustom[i].querySelector("textarea").value;
            emptyArray[emptyArray.length - 1].answer = aText;
          }
        }
        emptyArray.push({ quizType: "type" });
      } // For multiple choice
      else {
        for (let i = 0; i < divCustom.length; i++) {
          if (i % 2 === 0) {
            let qText = divCustom[i].querySelector("textarea").value;
            emptyArray.push({ question: qText, answer: [], correct: "" });
          } else {
            let answers = [];
            let aArea = divCustom[i].querySelectorAll("textarea");
            for (let j = 0; j < 4; j++) {
              answers.push(aArea[j].value);
            }
            emptyArray[emptyArray.length - 1].answer = answers;
            emptyArray[emptyArray.length - 1].correct = answers[0];
          }
        }
        emptyArray.push({ quizType: "multiple choice" });
      }

      //Store the array in localStorage
      localStorage.setItem(label.value, JSON.stringify(emptyArray));

      //Completed the process
      localStorage.setItem("complete", "true");

      //Store the word
      localStorage.setItem("customPageLabel", label.value); // store the value of the input
      window.location.href = "../main.html";
    };
    canc.onclick = function () {
      popHidesCr();
    };
  } else if (checkLabel) {
    topEnterLabel.style.backgroundColor = "rgb(218,48,93)";
    const textD = popupCon.querySelector(".popup-text-container");
    popsC();
    let textDiv = (textD.querySelector(
      "p"
    ).innerHTML = `The Quiz Title "<span style=" text-decoration: underline; color:black; font-size:40px">${label.value}</span>" is Already in Use`);

    okButton.onclick = function () {
      popHidesC();
    };
  } else {
    popsC();
    if (label.value === "")
      topEnterLabel.style.backgroundColor = "rgb(218,48,93)";

    const textD = popupCon.querySelector(".popup-text-container");
    let textDiv = (textD.querySelector("p").textContent =
      "Please Finish the Process");
    okButton.onclick = function () {
      popHidesC();
    };
  }
};

//Check if input has value. Return false if none
function hasContent() {
  let qaInput = divQcontainer.querySelectorAll(".questionDiv, .answerDiv");
  let hasValue = true;

  if (localStorage.getItem("quizType") === "type") {
    for (let i = 0; i < qaInput.length; i++) {
      let area = qaInput[i].querySelector("textarea").value;
      let t = qaInput[i].querySelector("p");
      if (area === "") {
        if (hasValue) hasValue = false;
        qaInput[i].style.backgroundColor = "rgb(218,48,93)";
        t.style.color = "white";
      }
    }
    console.log("type");
    return hasValue;
  } else {
    for (let i = 0; i < qaInput.length; i++) {
      let t = qaInput[i].querySelector("p");
      if (i % 2 == 0) {
        let area = qaInput[i].querySelector("textarea").value;
        let t = qaInput[i].querySelector("p");
        if (area === "") {
          if (hasValue) hasValue = false;
          qaInput[i].style.backgroundColor = "rgb(218,48,93)";
          t.style.color = "white";
        }
      } else {
        let tempVal = true;
        let multi = qaInput[i].querySelectorAll("textarea");
        for (let j = 0; j < multi.length; j++) {
          if (multi[j].value === "") {
            tempVal = false;
            if (hasValue) hasValue = false;
            break;
          }
        }
        if (!tempVal) {
          qaInput[i].style.backgroundColor = "rgb(218,48,93)";
          t.style.color = "white";
        }
      }
    }
    console.log("multi");
    return hasValue;
  }
}
let typeQ = localStorage.getItem("quizType");
window.onload = function () {
  localStorage.setItem("complete", "false");
  localStorage.getItem("quizType");
  if (typeQ === "type") newQ();
  else newM();
};
const questionInps = document.querySelector(".question-input");
//Change color if label input has no value
function checkLab() {
  if (label.value != "") {
    topEnterLabel.style.backgroundColor = "teal";
  } else {
    topEnterLabel.style.backgroundColor = "gray";
  }
}

label.addEventListener("input", checkLab);

//Multiple choice type quiz function
function newM() {
  createCount++;

  //Make the question div
  let questionDiv = document.createElement("div");
  questionDiv.classList.add("questionDiv");

  //Make the answer div
  let answerDiv = document.createElement("div");
  answerDiv.classList.add("answerDiv");
  answerDiv.classList.add("answerDivM");

  //Make the P element for question div
  let questionP = document.createElement("p");
  questionP.classList.add("question-count");
  questionP.textContent = `Enter Question #${createCount}`;
  questionDiv.appendChild(questionP);

  let answerP = document.createElement("p");
  answerP.classList.add("answer-count");
  answerP.textContent = `Enter Answer #${createCount}`;
  answerDiv.appendChild(answerP);

  //Make the QUESTION input

  let questionInp = document.createElement("textarea");
  questionInp.classList.add("question-input");
  questionInp.required = true;
  questionInp.placeholder = "Enter the question here";

  questionDiv.appendChild(questionInp);
  questionInp.addEventListener("input", function () {
    if (questionInp.value != "") {
      questionDiv.style.backgroundColor = "teal";
      questionP.style.color = "white"; // Change the background of the new questionDiv
    } else {
      questionDiv.style.backgroundColor = "lightgray";
      questionP.style.color = "black"; // Change the background of the new questionDiv
    }
  });

  //Make the ANSWER input
  let answerInp = document.createElement("textarea");
  let answerInp2 = document.createElement("textarea");
  let answerInp3 = document.createElement("textarea");
  let answerInp4 = document.createElement("textarea");

  answerInp.classList.add("answer-inputM");
  answerInp2.classList.add("answer-inputM");
  answerInp3.classList.add("answer-inputM");
  answerInp4.classList.add("answer-inputM");

  answerInp.placeholder = "Enter CORRECT answer here";
  answerInp2.placeholder = "Enter FALSE answer here";
  answerInp3.placeholder = "Enter FALSE answer here";
  answerInp4.placeholder = "Enter FALSE answer here";

  let p1 = document.createElement("p");
  p1.textContent = "Correct Asnwer";
  p1.classList.add("multiP");

  let p2 = document.createElement("p");
  p2.textContent = "Wrong Asnwer";
  p2.classList.add("multiP");

  let p3 = document.createElement("p");
  p3.textContent = "Wrong Asnwer";
  p3.classList.add("multiP");

  let p4 = document.createElement("p");
  p4.textContent = "Wrong Asnwer";
  p4.classList.add("multiP");

  answerDiv.appendChild(answerInp);

  answerDiv.appendChild(answerInp2);

  answerDiv.appendChild(answerInp3);

  answerDiv.appendChild(answerInp4);

  //Check if answer Input has value
  function changeInpColor(inpNum, color) {
    inpNum.addEventListener("input", function () {
      if (inpNum.value != "") {
        inpNum.style.backgroundColor = color;
        inpNum.style.caretColor = "ivory";
      } else {
        inpNum.style.backgroundColor = "ivory";
        inpNum.style.caretColor = "black";
      }
    });
  }
  changeInpColor(answerInp, "rgb(0,167,109)");
  changeInpColor(answerInp2, "rgb(213,69,108)");
  changeInpColor(answerInp3, "rgb(213,69,108)");
  changeInpColor(answerInp4, "rgb(213,69,108)");

  //Change answerDivM color
  function changeAnswerColor() {
    if (
      answerInp.value != "" &&
      answerInp2.value != "" &&
      answerInp3.value != "" &&
      answerInp4.value != ""
    ) {
      answerDiv.style.backgroundColor = "teal";
      answerP.style.color = "white";
    } else {
      answerDiv.style.backgroundColor = "lightgray";
      answerP.style.color = "black";
    }
  }

  answerInp.addEventListener("input", changeAnswerColor);
  answerInp2.addEventListener("input", changeAnswerColor);
  answerInp3.addEventListener("input", changeAnswerColor);
  answerInp4.addEventListener("input", changeAnswerColor);

  //Make the ADD Button
  let buttonDiv = document.createElement("div");
  buttonDiv.classList.add("button-container-add");
  buttonDiv.id = "adDiv";

  // MULTIPLE CHOICE MAKE THE AUTOFILL BUTTON USING API
  let aiButtonDiv = document.createElement("div");
  aiButtonDiv.classList.add("button-container-plus");
  buttonDiv.style.gridColumn = "span 3";

  let aiButton = document.createElement("button");
  aiButton.classList.add("plus-button");
  aiButton.textContent = "Auto Fill";

  //API function
  aiButton.onclick = async function () {
    const autoQuest = await autoQuestion();
    questionInp.textContent = autoQuest[0];
    answerInp.textContent = autoQuest[1];
  };

  //Make the delete button

  let delDiv = document.createElement("div");
  delDiv.classList.add("button-container-delete");
  delDiv.id = "xCreateDiv";

  let buttonAdd = document.createElement("button");
  buttonAdd.classList.add("add-button");
  buttonAdd.id = "adBut";
  buttonAdd.textContent = "Add";
  buttonAdd.onclick = function () {
    buttonDiv.remove();

    newM();
  };

  buttonDiv.appendChild(buttonAdd);

  let delButton = document.createElement("button");
  delButton.classList.add("delete-button");
  delButton.textContent = "Delete";
  delButton.id = "delButs";
  delButton.onclick = function () {
    //DELETE BUTTON function
    pops();
    popDels.onclick = function () {
      // If the delete button was pressed

      questionDiv.classList.toggle("deleteAnim");
      answerDiv.classList.toggle("deleteAnim");
      setTimeout(function () {
        console.log("eto");
        questionDiv.remove();
        answerDiv.remove();

        updates();
      }, 500);

      popHides();
      console.log("omsim");
    };
    popcans.onclick = function () {
      popHides();
    };
  };

  delDiv.appendChild(delButton);
  answerDiv.appendChild(delDiv);
  //APPEND the elements in the main div container
  divQcontainer.appendChild(questionDiv);
  divQcontainer.appendChild(answerDiv);
  aiButtonDiv.appendChild(aiButton);
  divQcontainer.appendChild(aiButtonDiv);

  divQcontainer.appendChild(buttonDiv);
}

async function autoQuestion() {
  try {
    const api =
      "https://opentdb.com/api.php?amount=1&category=9&difficulty=easy&type=multiple";

    const response = await fetch(api);
    if (!response.ok) {
      throw new Error("Error in API");
    }
    const data = await response.json();

    // Decode HTML entities
    const decodeHTML = (html) => {
      const tempElement = document.createElement("textarea");
      tempElement.innerHTML = html;
      return tempElement.value;
    };
    const correctAnswer = "";
    const question = decodeHTML(data.results[0].question);
    if ((typeQ = "type")) {
      correctAnswer = decodeHTML(data.results[0].correct_answer);
    }

    console.log(question);
    console.log(correctAnswer);

    return [question, correctAnswer];
  } catch (error) {
    console.error(error);
    return ["Error QUESTION", "Error ANSWER"];
  }
}

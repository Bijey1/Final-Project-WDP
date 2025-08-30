const divContainer = document.getElementById("main-content");
const plusButton = document.querySelector(".button-container-plus");
const headerLeft = document.querySelector(".header-left");
const popup = document.querySelector(".popup-container");
const popDel = document.getElementById("popdel");
const popcan = document.getElementById("popcan");
const multiple = document.querySelector(".multiple");
const xType = document.getElementById("x-choiceBut");
const createChoice = document.getElementById("create-choice");

let count = 0;
let deleteConfirm = false;

function createCustom() {
  if (count == 0) addCustomCount();

  count = parseInt(localStorage.getItem("cnt")) || 0;
  count++;
  localStorage.setItem("cnt", count);

  // Create a new Div
  let dashed = document.createElement("div");
  dashed.classList.add("dashed-container");

  // Create the custom label
  let label = document.createElement("p");
  label.textContent = `Custom Quiz #${localStorage.getItem("cnt")}`;

  // Create the new + button container again
  let plusContainer = document.createElement("div");
  plusContainer.classList.add("button-container-plus");

  // Create a new + button again
  let NewplusButton = document.createElement("button");
  NewplusButton.classList.add("plus-button");
  NewplusButton.textContent = "+";
  NewplusButton.onclick = function () {
    addCustomCount();
    createCustom();
    plusContainer.remove();
  };

  // Create a new X button container
  let XbuttonContainer = document.createElement("div");
  XbuttonContainer.classList.add("button-container-x");
  XbuttonContainer.onclick = function () {
    pop();
    popDel.onclick = function () {
      // If the delete button was pressed
      let saveP = dashed.querySelector("p");
      let pElem = saveP.textContent;

      let customCount = parseInt(localStorage.getItem("customCnt"));
      customCount--;
      localStorage.setItem("customCnt", customCount);
      console.log(parseInt(localStorage.getItem("customCnt")));

      if (parseInt(localStorage.getItem("customCnt")) === 0) {
        reset();
      }
      popHide();
      dashed.classList.add("dashed-container-delete");
      setTimeout(function () {
        dashed.remove();
      }, 500); // Remove Delay
      deleteDivs(pElem); // Save the updated state after deletion
    };
    popcan.onclick = function () {
      popHide();
    };
  };

  // Create a new X button
  let Xbutton = document.createElement("button");
  Xbutton.classList.add("x-button");
  Xbutton.textContent = "X";
  Xbutton.onclick = function () {
    pop();
    popDel.onclick = function () {
      // If the delete button was pressed
      popHide();
      //Delete the localStorage array
      let labelArray = JSON.parse(localStorage.getItem("labelArr"));
      let saveP = divContainer.querySelector(".custom-container");
      let pCustom = saveP.querySelector("p");
      let pElem = pCustom.textContent;
      if (labelArray.includes(pElem)) localStorage.removeItem(pElem);

      let customCount = parseInt(localStorage.getItem("customCnt"));
      customCount--;
      localStorage.setItem("customCnt", customCount);
      console.log(parseInt(localStorage.getItem("customCnt")));

      if (parseInt(localStorage.getItem("customCnt")) === 0) {
        reset();
      }

      dashed.classList.add("dashed-container-delete");
      setTimeout(function () {
        dashed.remove();
      }, 500); // Remove Delay
      deleteDivs(pElem); // Save the updated state after deletion
    };
    popcan.onclick = function () {
      popHide();
    };
  };

  // Append X container
  XbuttonContainer.appendChild(Xbutton);

  // Create a new create quiz button container again
  let createContainer = document.createElement("div");
  createContainer.classList.add("button-container-create");

  //Create Button quiz type

  // Create a new create quiz button again
  let NewcreateButton = document.createElement("button");
  NewcreateButton.classList.add("create-button");
  NewcreateButton.textContent = "Create Quiz";
  NewcreateButton.onclick = function () {
    popM();
    createChoice.onclick = function () {
      selectValue();
      let saveP = dashed.querySelector("p");
      localStorage.setItem("customLabel", saveP.textContent);
      console.log(localStorage.getItem("customLabel"));
      window.location.href = "html/customPage.html";
    };
  };

  // Append the plus button to the plus container
  plusContainer.appendChild(NewplusButton);

  // Append the create quiz button to the container
  createContainer.appendChild(NewcreateButton);

  dashed.appendChild(XbuttonContainer);
  dashed.appendChild(label);

  // Append the button to dashed container
  dashed.appendChild(createContainer);

  // Show the new plus button to the container
  divContainer.appendChild(dashed);
  divContainer.appendChild(plusContainer);

  // Save the divs
  saveDiv();
}

function update() {
  let divs = divContainer.querySelectorAll(".dashed-container");
  for (let i = 0; i < divs.length; i++) {
    let updateName = divs[i].querySelector("p");
    updateName.textContent = `Custom Quiz #${i + 1}`;
    count = i + 1;
  }
}

function pop() {
  popup.style.display = "block";
  divContainer.style.opacity = "0.2";
  divContainer.style.pointerEvents = "none";
  headerLeft.style.pointerEvents = "none";
}

function popHide() {
  popup.style.display = "none";
  divContainer.style.opacity = "1";
  divContainer.style.pointerEvents = "auto";
  headerLeft.style.pointerEvents = "auto";
}

function reset() {
  localStorage.removeItem("customCnt");
  localStorage.removeItem("divs");
  console.log(localStorage.getItem("customCnt"));
}

function addCustomCount() {
  // ADD whenever the plus button is clicked
  let customCount = parseInt(localStorage.getItem("customCnt")) || 0;
  customCount++;
  localStorage.setItem("customCnt", customCount);
  console.log(parseInt(localStorage.getItem("customCnt")));
}

function saveDiv() {
  // SAVE THE DIVS
  let divsArray = [];
  let divs = divContainer.querySelectorAll(
    ".dashed-container, .custom-container"
  ); // Get all dashed containers

  for (let i = 0; i < divs.length; i++) {
    let paragraphText = divs[i].querySelector("p").textContent; // Get text content of each div
    divsArray.push(paragraphText); // Push text to array
  }
  localStorage.setItem("divs", JSON.stringify(divsArray)); // Save array to localStorage
}
function deleteDivs(pElem) {
  let divsArray = [];
  let labArr = JSON.parse(localStorage.getItem("labelArr"));
  let divs = divContainer.querySelectorAll(
    ".dashed-container, .custom-container"
  ); // Get all dashed containers

  for (let i = 0; i < divs.length; i++) {
    let paragraphText = divs[i].querySelector("p").textContent; // Get text content of each div
    divsArray.push(paragraphText); // Push text to array
  }
  //FILTER THE DELETED DIV
  let divsD = JSON.parse(localStorage.getItem("divs"));
  try {
    let itemToRemove = pElem;
    let newArray = divsD.filter(function (item) {
      return item !== itemToRemove;
    });

    localStorage.setItem("divs", JSON.stringify(newArray)); // Save array

    let itemtorem = pElem;
    let newArra = labArr.filter(function (item) {
      return item !== itemtorem;
    });

    localStorage.setItem("labelArr", JSON.stringify(newArra));
  } catch {
    let arrs = [];
    localStorage.setItem("labelArr", JSON.stringify(arrs));
  }
}

function loadDivs() {
  let divs = JSON.parse(localStorage.getItem("divs")); // Retrieve and parse saved divs

  if (divs) {
    for (let i = 0; i < divs.length; i++) {
      // Loop through all lo  aded div
      let labArr = JSON.parse(localStorage.getItem("labelArr"));
      //Check if customPageLabel has value in the 2nd html file

      //Check if user has completed the process
      if (localStorage.getItem("complete") === "true") {
        if (divs[i] === localStorage.getItem("customLabel")) {
          divs[i] = localStorage.getItem("customPageLabel");
        }
      }

      let labelArray = JSON.parse(localStorage.getItem("labelArr"));
      let newDiv = document.createElement("div");

      // Create a new div for each item
      if (labelArray) {
        if (labelArray.includes(divs[i])) {
          newDiv.classList.add("custom-container");
        } else {
          newDiv.classList.add("dashed-container");
        }
      } else {
        newDiv.classList.add("dashed-container");
      }

      // Create the X button container
      let XbuttonContainer = document.createElement("div");
      XbuttonContainer.classList.add("button-container-x");
      XbuttonContainer.onclick = function () {
        pop();
        popDel.onclick = function () {
          let pElem = divs[i];
          localStorage.removeItem(pElem);

          console.log("HELLO PO2");

          let customCount = parseInt(localStorage.getItem("customCnt"));
          customCount--;
          localStorage.setItem("customCnt", customCount);
          console.log(parseInt(localStorage.getItem("customCnt")));

          if (parseInt(localStorage.getItem("customCnt")) === 0) {
            reset();
          }
          popHide();
          newDiv.classList.add("dashed-container-delete");
          setTimeout(function () {
            newDiv.remove();
          }, 500); // Remove Delay
          deleteDivs(pElem); // Save the updated state after deletion
        };
        popcan.onclick = function () {
          popHide();
        };
      };

      // Create a new X button
      let Xbutton = document.createElement("button");
      Xbutton.classList.add("x-button");
      Xbutton.textContent = "X";
      Xbutton.onclick = function () {
        pop();
        popDel.onclick = function () {
          console.log("epal");

          let customCount = parseInt(localStorage.getItem("customCnt"));
          customCount--;
          localStorage.setItem("customCnt", customCount);
          console.log(parseInt(localStorage.getItem("customCnt")));

          if (parseInt(localStorage.getItem("customCnt")) === 0) {
            reset();
          }

          newDiv.classList.add("dashed-container-delete");
          setTimeout(function () {
            newDiv.remove();
          }, 500); // Remove Delay
          deleteDivs(pElem); // Save the updated state after deletion
        };
        popcan.onclick = function () {
          popHide();
        };
      };

      // Append X button to X container
      XbuttonContainer.appendChild(Xbutton);

      // Create a new paragraph for the quiz title
      let newP = document.createElement("p");
      newP.textContent = divs[i]; // Set text content from saved data

      // Create a new create quiz button container

      let createContainer = document.createElement("div");

      let isInclude = labArr && labArr.includes(divs[i]);

      if (isInclude) {
        createContainer.classList.add("button-container-start");
      } else {
        createContainer.classList.add("button-container-create");
      }

      // Create a new create quiz button
      let NewcreateButton = document.createElement("button");
      if (isInclude) {
        NewcreateButton.classList.add("start-button");
        NewcreateButton.textContent = "Start";
        NewcreateButton.onclick = function () {
          //Start Quiz Button
          let saveP = newDiv.querySelector("p");
          localStorage.setItem("customLabel", saveP.textContent);

          window.location.href = "html/quizPage.html";
        };
      } else {
        NewcreateButton.classList.add("create-button");
        NewcreateButton.textContent = "Create Quiz";

        NewcreateButton.onclick = function () {
          popM();

          createChoice.onclick = function () {
            selectValue();

            let saveP = newDiv.querySelector("p");
            localStorage.setItem("customLabel", saveP.textContent);

            console.log(localStorage.getItem("customLabel"));
            window.location.href = "html/customPage.html";
          };
        };
      }

      // Append the create quiz button to the container
      createContainer.appendChild(NewcreateButton);

      // Append all components to the newDiv
      newDiv.appendChild(XbuttonContainer);
      newDiv.appendChild(newP);
      newDiv.appendChild(createContainer);

      // Append the newDiv to the divContainer
      divContainer.appendChild(newDiv);
    }
    saveDiv();
  }
}

// Load divs when the page is loaded
window.onload = function () {
  loadDivs();

  let plusContainer = document.createElement("div");
  plusContainer.classList.add("button-container-plus");

  // Create a new + button again
  let NewplusButton = document.createElement("button");
  NewplusButton.classList.add("plus-button");
  NewplusButton.textContent = "+";
  NewplusButton.onclick = function () {
    plusContainer.remove();
    createCustom();
  };

  plusContainer.appendChild(NewplusButton);
  divContainer.appendChild(plusContainer);
  saveDiv();
};

function resetCustomCount() {
  // RESET THE COUNTER FOR CUSTOM QUIZ #
  localStorage.setItem("cnt", "0");
}
function clear() {
  localStorage.clear();
}

//Quiz type function
function selectValue() {
  let selectedRadio = document.querySelector('input[name="quiz-type"]:checked');
  let quizType;
  if (selectedRadio) {
    if (selectedRadio.value === "1") {
      quizType = "type";
      localStorage.setItem("quizType", quizType);
    } else {
      quizType = "multiple";
      localStorage.setItem("quizType", quizType);
    }
  } else {
    return false;
  }
}
const ty = document.getElementById("ty");
//Quiz type popup
function popM() {
  ty.style.color = "black";
  multiple.style.display = "block";
  divContainer.style.opacity = "0.2";
  divContainer.style.pointerEvents = "none";
  headerLeft.style.pointerEvents = "none";
}

function popHideM() {
  multiple.style.display = "none";
  divContainer.style.opacity = "1";
  divContainer.style.pointerEvents = "auto";
  headerLeft.style.pointerEvents = "auto";
}

const radios = multiple.querySelectorAll("input[name='quiz-type']");

const mult = document.getElementById("mult");

radios.forEach((radio) => {
  radio.addEventListener("input", ch);
});

function ch() {
  if (radios[0].checked) ty.style.color = "black";
  else ty.style.color = "gray";

  if (radios[1].checked) mult.style.color = "black";
  else mult.style.color = "gray";
}

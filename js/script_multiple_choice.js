const BTN_UNSELECTED = "btn-primary";
const BTN_SELECTED = "btn-secondary";
const BTN_CORRECT = "btn-success";
const BTN_WRONG = "btn-danger";
const SUBMIT = "Submit";
const REVERT = "Revert";
const WRONG = "wrong";
const CORRECT = "correct";

function toggleClass(element, submitor) {
    if (document.getElementById(submitor).classList.contains(BTN_UNSELECTED)) {
        toggleClassIntern(element);
    }
}

function toggleClassIntern(element) {
    element.classList.toggle(BTN_SELECTED);
    element.classList.toggle(BTN_UNSELECTED);
}

function toggleClassCorrection(element) {
    if (element.classList.contains(CORRECT)) {
        element.classList.toggle(BTN_CORRECT);
        return 0;
    } else if (element.classList.contains(WRONG)) {
        element.classList.toggle(BTN_WRONG);
        return 1;
    }
}

function validateCorrect(countWrong, textFieldID) {
    if (countWrong > 0) {
        var endString = " falsche Antworten!";
        if (countWrong == 1) {
            endString = " falsche Antwort!";
        }
        setText(textFieldID, "Aufgabe falsch beantwortet! " + countWrong + endString);
    } else {
        setText(textFieldID, "Aufgabe richtig beantwortet");
    }
}

function submitAnswer(element, questionClassName, textFieldID) {
    const questions = document.getElementsByClassName(questionClassName);
    var atLeastOneSelected = false;
    for (let j = 0; j < questions.length; j++) {
        const item = questions.item(j);
        if (item.classList.contains(BTN_SELECTED)) {
            atLeastOneSelected = true;
            break;
        }
    }
    if (atLeastOneSelected) {
        element.classList.toggle(BTN_SELECTED);
        element.classList.toggle(BTN_UNSELECTED);
        if (element.classList.contains(BTN_SELECTED)) {
            var countWrong = 0;
            for (let i = 0; i < questions.length; i++) {
                const item = questions.item(i);
                if (item.classList.contains(BTN_SELECTED)) {
                    countWrong += toggleClassCorrection(item);
                }
            }
            validateCorrect(countWrong, textFieldID);
            element.innerHTML=REVERT;
        } else if (element.classList.contains(BTN_UNSELECTED)) {
            for (let i = 0; i < questions.length; i++) {
                const item = questions.item(i);
                if (item.classList.contains(BTN_SELECTED)) {
                    toggleClassCorrection(item);
                    toggleClassIntern(item);
                    setText(textFieldID, "");
                }
            }
            element.innerHTML=SUBMIT;
        }  
    }   
}

function setText(textFieldID, text) {
    document.getElementById(textFieldID).innerHTML=text;
}
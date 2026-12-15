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
        toggleClassIntern(element.classList);
    }
}

function toggleClassIntern(elementCL) {
    elementCL.toggle(BTN_SELECTED);
    elementCL.toggle(BTN_UNSELECTED);
}

function toggleClassCorrection(elementCL) {
    if (elementCL.contains(CORRECT)) {
        elementCL.toggle(BTN_CORRECT);
        return 0;
    } else if (elementCL.contains(WRONG)) {
        elementCL.toggle(BTN_WRONG);
        return 1;
    }
}

function validateCorrect(amountWrong, textFieldID) {
    if (amountWrong > 0) {
        var endString = " falsche " + getSingularPluralAntwort(amountWrong) + "!";
        setText(textFieldID, "Aufgabe falsch beantwortet! " + amountWrong + endString);
    } else {
        setText(textFieldID, "Aufgabe richtig beantwortet!");
    }
}

function submitAnswer(element, questionClassName, textFieldID) {
    const questions = document.getElementsByClassName(questionClassName);
    var amountCorrect = 0;
    var amountSelected = 0;
    for (let j = 0; j < questions.length; j++) {
        const item = questions.item(j);
        if (item.classList.contains(BTN_SELECTED)) {
            amountSelected++;
        }
        if (item.classList.contains(CORRECT)) {
            amountCorrect++;
        }
    }
    if (amountSelected == amountCorrect) {
        element.classList.toggle(BTN_SELECTED);
        element.classList.toggle(BTN_UNSELECTED);
        if (element.classList.contains(BTN_SELECTED)) {
            element.innerHTML=handleSubmit(questions, textFieldID);
        } else if (element.classList.contains(BTN_UNSELECTED)) {
            element.innerHTML=handleRevert(questions, textFieldID);
        }  
    } else {
        setText(textFieldID, "Bitte genau " + amountCorrect + " " + getSingularPluralAntwort(amountCorrect) + " angeben!");
    }
}

function handleSubmit(questions, textFieldID) {
    var amountWrong = 0;
    for (let i = 0; i < questions.length; i++) {
        const itemCL = questions.item(i).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            amountWrong += toggleClassCorrection(itemCL);
        }
    }
    validateCorrect(amountWrong, textFieldID);
    return REVERT;
}

function handleRevert(questions, textFieldID) {
    for (let i = 0; i < questions.length; i++) {
        const itemCL = questions.item(i).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            toggleClassCorrection(itemCL);
            toggleClassIntern(itemCL);
            setText(textFieldID, "Text");
        }
    }
    return SUBMIT;
}

function setText(textFieldID, text) {
    document.getElementById(textFieldID).innerHTML=text;
}

function getSingularPluralAntwort(amount) {
    var antwort = "Antworten";
    if (amount == 1) {
        antwort = "Antwort";
    }
    return antwort;
}
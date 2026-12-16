const BTN_UNSELECTED = "btn-primary";
const BTN_SELECTED = "btn-secondary";
const BTN_CORRECT = "btn-success";
const BTN_WRONG = "btn-danger";
const STRING_SUBMIT = "Submit";
const STRING_REVERT = "Revert";
const STRING_WRONG = "wrong";
const STRING_CORRECT = "correct";
const CLASS_SUBMIT = ".q-sub";
const TEXT_CLASS = ".q-text";
const CLASS_QUESTION = ".question";

function toggleClass(element) {
    const holderDiv = element.parentElement.parentElement;
    const submitBTN = holderDiv.querySelector(CLASS_SUBMIT);
    if (submitBTN?.classList.contains(BTN_UNSELECTED)) {
        toggleClassIntern(element.classList);
    }
}

function toggleClassIntern(elementCL) {
    elementCL.toggle(BTN_SELECTED);
    elementCL.toggle(BTN_UNSELECTED);
}

function toggleClassCorrection(elementCL) {
    if (elementCL.contains(STRING_CORRECT)) {
        elementCL.toggle(BTN_CORRECT);
        return 0;
    } else if (elementCL.contains(STRING_WRONG)) {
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

function submitAnswer(element) {
    const holderDiv = element.parentElement;
    const questions = holderDiv.querySelectorAll(CLASS_QUESTION);
    const textField = holderDiv.querySelector(TEXT_CLASS);
    var amountCorrect = 0;
    var amountSelected = 0;
    for (let j = 0; j < questions.length; j++) {
        const itemCL = questions.item(j).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            amountSelected++;
        }
        if (itemCL.contains(STRING_CORRECT)) {
            amountCorrect++;
        }
    }
    if (amountSelected == amountCorrect) {
        element.classList.toggle(BTN_SELECTED);
        element.classList.toggle(BTN_UNSELECTED);
        if (element.classList.contains(BTN_SELECTED)) {
            element.innerHTML=handleSubmit(questions, textField);
        } else if (element.classList.contains(BTN_UNSELECTED)) {
            element.innerHTML=handleRevert(questions, textField);
        }  
    } else {
        setText(textField, "Bitte genau " + amountCorrect + " " + getSingularPluralAntwort(amountCorrect) + " angeben!");
    }
}

function handleSubmit(questions, textField) {
    var amountWrong = 0;
    for (let i = 0; i < questions.length; i++) {
        const itemCL = questions.item(i).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            amountWrong += toggleClassCorrection(itemCL);
        }
    }
    validateCorrect(amountWrong, textField);
    return STRING_REVERT;
}

function handleRevert(questions, textField) {
    for (let i = 0; i < questions.length; i++) {
        const itemCL = questions.item(i).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            toggleClassCorrection(itemCL);
            toggleClassIntern(itemCL);
            setText(textField, "Text");
        }
    }
    return STRING_SUBMIT;
}

function setText(textField, text) {
    textField.innerHTML=text;
}

function getSingularPluralAntwort(amount) {
    var antwort = "Antworten";
    if (amount == 1) {
        antwort = "Antwort";
    }
    return antwort;
}
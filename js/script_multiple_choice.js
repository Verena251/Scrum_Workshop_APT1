/**
 * Diese Datei enthält eine Logik, welche auf Button-Clicks im html reagiert.
 * Sie wertet für jeden Frageblock dabei automatisch und seperat aus, wie viele Antworten als Korrekt gelten, 
 * sodass im html möglicht wenig Anpassungsbedarf besteht.
 * Über das toggeln von Klassen werden die Buttons dann entsprechend visuell angepasst (Farbe ändert sich) 
 * und eine Textausgabe gibt den Korrektheitsgrad der Eingabe aus.
 */

/**
 * Konstante Werte um Magic Strings zu vermeiden
 */
// Button-Klassen
const BTN_UNSELECTED = "btn-primary";
const BTN_SELECTED = "btn-secondary";
const BTN_CORRECT = "btn-success";
const BTN_WRONG = "btn-danger";
// Element-Display-Texte
const STRING_SUBMIT = "Prüfen";
const STRING_REVERT = "Zurücksetzen";
const STRING_TEXT_EMPTY = "";
// Logische Namen zu Auswertung (Klassen im html)
const STRING_WRONG = "wrong";
const STRING_CORRECT = "correct";
// Klassen zur Element-Findung
const CLASS_SUBMIT = ".q-sub";
const TEXT_CLASS = ".q-text";
const CLASS_QUESTION = ".question";

/**
 * Externe Funktion.
 * Funktion wird aufgerufen durch Button-Click im html.
 * Findet zum gegeben Element den obersten Container der Fragelogik und leitet daraus den Submit-Button ab.
 * Führt abhängig vom Zustand des Submit-Buttons toggleClassIntern() aus, um das Element in den "Selected"-Zustand zu überführen.
 * @param {*} element: btn-element (Frage-Btn)
 */
function toggleClass(element) {
    const holderDiv = element.parentElement.parentElement;
    const submitBTN = holderDiv.querySelector(CLASS_SUBMIT);
    if (submitBTN?.classList.contains(BTN_UNSELECTED)) {
        toggleClassIntern(element.classList);
    }
}

/**
 * Interne Funktion.
 * Wechselt das Element zwischen "Selected"-Zustand und "Unselected"-Zustand.
 * Wechsel geschieht durch toggle der Klassen des Elements.
 * @param {*} elementCL: btn-element-classlist (Frage-Btn)
 */
function toggleClassIntern(elementCL) {
    elementCL.toggle(BTN_SELECTED);
    elementCL.toggle(BTN_UNSELECTED);
}

/**
 * Interne Funktion.
 * Wechselt Element abhängig von  Korrektheit (Klasse im html) auf entsprechende Button-Art.
 * Wechsel geschieht durch toggle der Klassen des Elements.
 * Zurückgegebene Zahl gibt Ausschluss auf Korrektheit zum weiterarbeiten.
 * @param {*} elementCL: btn-element-classlist (Frage-Btn)
 * @returns 0 falls Frage korrekt beantwortet war & 1 falls Frage falsch beantwortet war
 */
function toggleClassCorrection(elementCL) {
    if (elementCL.contains(STRING_CORRECT)) {
        elementCL.toggle(BTN_CORRECT);
        return 0;
    } else if (elementCL.contains(STRING_WRONG)) {
        elementCL.toggle(BTN_WRONG);
        return 1;
    }
}

/**
 * Interne Funktion.
 * Führt abhängig von Anzahl der falsch beantworteten Fragen die setText() aus.
 * Dabei wird auf Grammatik ensprechend der Menge (Singular/Plural) geachtet.
 * @param {*} amountWrong: Anzahl an Fragen, welche falsch beantwortet wurden.
 * @param {*} textField: Textfeld, in dass eine Ausformulierung der Korrektheit geschrieben wird.
 */
function validateCorrect(amountWrong, textField) {
    if (amountWrong > 0) {
        var endString = " falsche " + getSingularPluralAntwort(amountWrong) + "!";
        setText(textField, "Aufgabe falsch beantwortet! " + amountWrong + endString);
    } else {
        setText(textField, "Aufgabe richtig beantwortet!");
    }
}

/**
 * Externe Methode.
 * Funktion wird aufgerufen durch Button-Click im html.
 * Wertet für alle Fragen ihren neuen Zustand, abhängig von ihrer Korrektheit und ob sie Selected sind, aus.
 * Orchestriert die Interne Logic durch handleSubmit() und handleRevert().
 * @param {*} element: btn-element (Submit-Btn) 
 */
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

/**
 * Interne Funktion.
 * Wertet für alle Fragen ihren neuen Zustand, abhängig von ihrer Korrektheit und ob sie Selected sind, aus.
 * @param {*} questions: Liste an Fragen, welche zurückgesetzt werden soll. 
 * @param {*} textField: Textfeld, in dass ein Filler-Text geschrieben wird. 
 * @returns Text, welcher auf den Button geschrieben werden soll (STRING_REVERT).
 */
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

/**
 * Interne Funktion.
 * Setzt alle Fragen auf den Ausgangszustand zurück (Unselected).
 * @param {*} questions: Liste an Fragen, welche zurückgesetzt werden soll.
 * @param {*} textField: Textfeld, in dass ein Filler-Text geschrieben wird.
 * @returns Text, welcher auf den Button geschrieben werden soll (STRING_SUBMIT).
 */
function handleRevert(questions, textField) {
    for (let i = 0; i < questions.length; i++) {
        const itemCL = questions.item(i).classList;
        if (itemCL.contains(BTN_SELECTED)) {
            toggleClassCorrection(itemCL);
            toggleClassIntern(itemCL);
            setText(textField, STRING_TEXT_EMPTY);
        }
    }
    return STRING_SUBMIT;
}

/**
 * Interne Funktion.
 * Schreibt übergebenen Text ind übergebenes Textfeld.
 * @param {*} textField: Textfeld, in dass eine Ausformulierung der Korrektheit geschrieben wird.
 * @param {*} text: Text welcher in das Textfeld geschrieben werden soll. 
 */
function setText(textField, text) {
    textField.innerHTML=text;
}

/**
 * Interne Funktion.
 * Wertet abhängig von Anzahl aus, ob "Antwort" oder "Antworten" ausgegeben werden soll.
 * @param {*} amount: Anzahl welche über Singular/Plural entscheiden soll.
 * @returns "Antwort" / "Antworten"
 */
function getSingularPluralAntwort(amount) {
    var antwort = "Antworten";
    if (amount == 1) {
        antwort = "Antwort";
    }
    return antwort;
}
function toggleClass(element, submitor) {
    if (document.getElementById(submitor).classList.contains("btn-primary")) {
        toggleClassIntern(element);
    }
}

function toggleClassIntern(element) {
    element.classList.toggle("btn-secondary");
    element.classList.toggle("btn-primary");
}

function toggleClassCorrection(element) {
    element.classList.toggle("btn-secondary");
    if (element.classList.contains("correct")) {
        element.classList.toggle("btn-success");
    } else {
        element.classList.toggle("btn-danger");
    }
}

function submitAnswer(element, question) {
    const questions = document.getElementsByClassName(question);
    element.classList.toggle("btn-secondary");
    element.classList.toggle("btn-primary");
    if (element.classList.contains("btn-secondary")) {
        for (let i = 0; i < questions.length; i++) {
            const item = questions.item(i);
            if (item.classList.contains("btn-secondary")) {
                item.innerHTML="test"; //Testing
                toggleClassCorrection(item);
            }
        }
    } else if (element.classList.contains("btn-primary")) {
        for (let i = 0; i < questions.length; i++) {
            const item = questions.item(i);
            if (item.classList.contains("btn-secondary")) {
                item.innerHTML="Revert" + i; //Testing
                toggleClassCorrection(item);
                toggleClassIntern(item);
            }
        }
    }    
}
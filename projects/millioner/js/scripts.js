var MONEY = [0, 500, 5000, 25000, 100000, 800000, 3000000];
var session = {
    questions: [],
    position: -1,
    isGameOver: false,
    stateOfAnswers: [0, 0, 0, 0],
};
var questions=[];
function ready() {
    session.questions = questions[Math.floor(Math.random() * 5)];
    session.stateOfAnswers = [0, 0, 0, 0];
    session.position++;
    var question = session.questions[session.position];
    document.getElementById("question").innerText = question.question;
    var position = Math.floor(Math.random() * 4);
    if (position != 0) {
        var tmpAnswer = question.answers[position];
        question.answers[position] = question.answers[0];
        question.answers[0] = tmpAnswer;
    }
    var answerNodes = document.querySelectorAll(".question-table tbody td span");
    for (var i = 0; i < answerNodes.length; i++) {
        answerNodes[i].parentNode.parentNode.className = "answer";
        if (position == i) {
            answerNodes[i].parentNode.parentNode.className += " right";
            session.stateOfAnswers[i] = 1;
        }
        answerNodes[i].innerText = question.answers[i];
    }

    var currentListNodes = document.querySelectorAll(".progress .current");
    for (var i = 0; i < currentListNodes.length; i++) {
        currentListNodes[i].className = "";
    }
    var progressNode = document.getElementsByClassName("progress")[0];
    var listItemNodes = [].slice.call(progressNode.children, 0);
    listItemNodes.reverse();
    listItemNodes[session.position].className = "current";

    document.getElementById("exit").addEventListener("click", function (e) {
        alert("Игра завершена. Выигрыш: " + MONEY[session.position].toLocaleString());
        window.location.reload(true);
    });

    document.getElementById("help50").addEventListener("click", function (e) {
        if (session.isGameOver || this.className == "help-50-used") {
            return;
        }
        this.className = "help-50-used";
        var answerNodes = document.querySelectorAll(".question-table tbody td");
        var deleteIndex1 = Math.floor(Math.random() * 3);
        var randomIndexes = [];
        for (var i = 0; i < 3; i++) {
            if (deleteIndex1 != i) {
                randomIndexes.push(i);
            }
        }
        var deleteIndex2 = randomIndexes[Math.floor(Math.random() * 2)];
        for (var i = 0, j = 0; i < answerNodes.length; i++) {
            if (!answerNodes[i].className.indexOf("right") !== -1) {
                if (j == deleteIndex1 || j == deleteIndex2) {
                    answerNodes[i].className = "empty";
                    session.stateOfAnswers[i] = -1;
                }
                j++;
            }
        }
    });

    document.getElementById("helpAudience").addEventListener("click", function (e) {
        if (session.isGameOver || this.className == "help-audience-used") {
            return;
        }
        this.className = "help-audience-used";
        var totalPercentage = 101;
        var percentages = [];
        var iterationsCount = session.stateOfAnswers.indexOf(-1) === -1 ? 3 : 1;
        for (var i = 0; i < iterationsCount; i++) {
            var percentage = Math.floor(Math.random() * totalPercentage);
            totalPercentage -= percentage;
            percentages.push(percentage);
        }
        percentages.push(totalPercentage - 1);
        var message = "";
        for (var i = 0, j = 0; i < session.stateOfAnswers.length; i++) {
            if (session.stateOfAnswers[i] == -1) {
                continue;
            }
            message += String.fromCharCode(65 + i) + ": " + percentages[j] + "%\n";
            j++;
        }
        alert(message);
    });

    document.getElementById("helpPhone").addEventListener("click", function (e) {
        if (session.isGameOver || this.className == "help-phone-used") {
            return;
        }
        this.className = "help-phone-used";
        var iterationsCount = session.stateOfAnswers.indexOf(-1) === -1 ? 3 : 1;
        var position = Math.floor(Math.random() * (iterationsCount + 1));
        for (var i = 0, j = 0; i < session.stateOfAnswers.length; i++) {
            if (session.stateOfAnswers[i] == -1) {
                continue;
            }
            if (position == j) {
                alert("Ответ: " + String.fromCharCode(65 + i));
                break;
            }
            j++;
        }
    });

    var answerButtons = document.querySelectorAll(".question-table tbody td");
    for (var i = 0; i < answerButtons.length; i++) {
        answerButtons[i].addEventListener("click", function () {
            if (this.className.indexOf("answer") === -1) {
                return;
            }
            if (this.className.indexOf("right") !== -1) {
                var answerButtons = document.querySelectorAll(".question-table tbody td");
                for (var i = 0; i < answerButtons.length; i++) {
                    var node = answerButtons[i];
                    if (node.className.indexOf("empty") !== -1) {
                    	node.className = "empty";
                    } else {
                    	node.className = "";
                    }
                }
                this.className = "user-right";
                setTimeout(function () {
                    if (session.position == 5) {
                        alert("Игра пройдена. Выигрыш: " + (3000000).toLocaleString());
                        window.location.reload(true);
                    } else {
                    	session.stateOfAnswers = [0, 0, 0, 0];
					    session.position++;
					    var question = session.questions[session.position];
					    document.getElementById("question").innerText = question.question;
					    var position = Math.floor(Math.random() * 4);
					    if (position != 0) {
					        var tmpAnswer = question.answers[position];
					        question.answers[position] = question.answers[0];
					        question.answers[0] = tmpAnswer;
					    }
					    var answerNodes = document.querySelectorAll(".question-table tbody td span");
					    for (var i = 0; i < answerNodes.length; i++) {
					        answerNodes[i].parentNode.parentNode.className = "answer";
					        if (position == i) {
					            answerNodes[i].parentNode.parentNode.className += " right";
					            session.stateOfAnswers[i] = 1;
					        }
					        answerNodes[i].innerText = question.answers[i];
					    }

					    var currentListNodes = document.querySelectorAll(".progress .current");
					    for (var i = 0; i < currentListNodes.length; i++) {
					        currentListNodes[i].className = "";
					    }
					    var progressNode = document.getElementsByClassName("progress")[0];
					    var listItemNodes = [].slice.call(progressNode.children, 0);
					    listItemNodes.reverse();
					    listItemNodes[session.position].className = "current";
                    }
                }, 1000);
            } else {
                session.isGameOver = true;
                var answerButtons = document.querySelectorAll(".question-table tbody td");
                for (var i = 0; i < answerButtons.length; i++) {
                    var node = answerButtons[i];
                    var emptyClassName;
                    if (node.className.indexOf("empty") !== -1) {
                    	emptyClassName = "empty";
                    } else {
                    	emptyClassName = "";
                    }
                    if (node.className.indexOf("right") !== -1) {
                    	node.className = "user-right"+ emptyClassName;
                    } else {
                    	node.className = ""+ emptyClassName;
                    }
                   
                }
                this.className = "user-wrong";
                setTimeout(function () {
                    var money = 0;
                    if (session.position >= 2 && session.position < 4) {
                        money = 5000;
                    } else if (session.position >= 4) {
                        money = 100000;
                    }
                    alert("Игра окончена. Выигрыш: " + money.toLocaleString());
                    window.location.reload(true);
                }, 1000);
            }
        });
    }
}
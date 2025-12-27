 const questions = [
      {
        question: "Which language is used for web development?",
        answers: [
          { text: "Python", correct: false },
          { text: "HTML", correct: true },
          { text: "C++", correct: false },
          { text: "Java", correct: false }
        ]
      },
      {
        question: "Which one is a JavaScript framework?",
        answers: [
          { text: "Laravel", correct: false },
          { text: "Django", correct: false },
          { text: "React", correct: true },
          { text: "Spring", correct: false }
        ]
      },
      {
        question: "CSS is used for?",
        answers: [
          { text: "Structure", correct: false },
          { text: "Styling", correct: true },
          { text: "Logic", correct: false },
          { text: "Database", correct: false }
        ]
      }
    ];

    let currentQuestionIndex = 0;
    let score = 0;

    const questionElement = document.getElementById("question");
    const answerButtons = document.getElementById("answer-buttons");
    const nextButton = document.getElementById("next-btn");

    function startQuiz() {
      document.querySelector('.start-screen').style.display = 'none';
      document.querySelector('.quiz').style.display = 'block';
      currentQuestionIndex = 0;
      score = 0;
      showQuestion();
    }

    function showQuestion() {
      resetState();
      let currentQuestion = questions[currentQuestionIndex];
      questionElement.innerText = currentQuestion.question;

      currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.addEventListener("click", () => selectAnswer(button, answer.correct));
        answerButtons.appendChild(button);
      });
    }

    function resetState() {
      nextButton.style.display = "none";
      while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
      }
    }

    function selectAnswer(button, correct) {
      if (correct) {
        button.classList.add("correct");
        score++;
      } else {
        button.classList.add("wrong");
      }

      Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
      });

      nextButton.style.display = "block";
    }

    function nextQuestion() {
      currentQuestionIndex++;
      if (currentQuestionIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    }

    function showResult() {
      document.querySelector('.quiz').style.display = 'none';
      document.querySelector('.result-screen').style.display = 'block';
      document.getElementById('score').innerText = `Your Score: ${score} / ${questions.length}`;
    }

    function restartQuiz() {
      document.querySelector('.result-screen').style.display = 'none';
      document.querySelector('.start-screen').style.display = 'block';
    }
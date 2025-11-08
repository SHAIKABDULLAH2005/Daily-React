import { useState } from "react";

function QuizApp() {
  const questions = [
    {
      question: "What is the capital of India?",
      options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
      answer: "Delhi",
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Earth", "Mars", "Venus", "Jupiter"],
      answer: "Mars",
    },
    {
      question: "React is mainly used for?",
      options: ["Database", "UI development", "Networking", "Security"],
      answer: "UI development",
    },
    {
      question: "Which keyword is used to declare a constant in JS?",
      options: ["var", "let", "const", "static"],
      answer: "const",
    },
    {
      question: "Which company developed React?",
      options: ["Google", "Facebook", "Microsoft", "Amazon"],
      answer: "Facebook",
    },
  ];

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleOptionChange = (qIndex, option) => {
    setAnswers({ ...answers, [qIndex]: option });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newScore = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.answer) newScore++;
    });
    setScore(newScore);
    setSubmitted(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="quiz-container">
      <h2>Quiz App</h2>
      <form onSubmit={handleSubmit}>
        {questions.map((q, index) => (
          <div key={index} className="question-block">
            <h4>{index + 1}. {q.question}</h4>
            {q.options.map((option, i) => {
              const isCorrect = submitted && option === q.answer;
              const isWrong = submitted && answers[index] === option && option !== q.answer;

              return (
                <label
                  key={i}
                  className={`option-label ${
                    isCorrect ? "correct" : isWrong ? "wrong" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${index}`}
                    value={option}
                    checked={answers[index] === option}
                    onChange={() => handleOptionChange(index, option)}
                    disabled={submitted}
                  />
                  {option}
                </label>
              );
            })}
          </div>
        ))}

        {!submitted ? (
          <button type="submit" className="quiz-button">Submit</button>
        ) : (
          <button type="button" onClick={handleRestart} className="quiz-button">
            Restart Quiz
          </button>
        )}
      </form>

      {submitted && (
        <h3 className="quiz-score">Your Score: {score} / {questions.length}</h3>
      )}
    </div>
  );
}

export default QuizApp;

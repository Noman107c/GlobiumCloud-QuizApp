import React, { useState, useEffect } from "react";
import "./App.css";

const questionsData = [
  {
    question: "What was the name of the hero in the 80s animated video game 'Dragon's Lair'?",
    options: ["Dirk the Daring", "Arthur", "Sir Toby Belch", "Guy of Gisbourne"],
    correct: "Dirk the Daring",
    difficulty: 3,
    category: "Video Games",
  },
  {
    question: "What is the scientific name for modern day humans?",
    options: ["Homo Sapiens", "Homo Ergaster", "Homo Erectus", "Homo Neanderthalensis"],
    correct: "Homo Sapiens",
    difficulty: 1,
    category: "Science",
  },
  {
    question: "What is Ron Weasley's middle name?",
    options: ["Bilius", "Arthur", "John", "Dominic"],
    correct: "Bilius",
    difficulty: 3,
    category: "Literature",
  },
  {
    question: "Who is the creator of the comic series \"The Walking Dead\"?",
    options: ["Robert Kirkman", "Stan Lee", "Malcolm Wheeler-Nicholson", "Robert Crumb"],
    correct: "Robert Kirkman",
    difficulty: 1,
    category: "Comics",
  },
  {
    question: "At the start of a standard game of the Monopoly, if you throw a double six, which square would you land on?",
    options: ["Electric Company", "Water Works", "Chance", "Community Chest"],
    correct: "Electric Company",
    difficulty: 2,
    category: "Board Games",
  },
  {
    question: "What is the capital of Jamaica?",
    options: ["Kingston", "Rio de Janeiro", "Dar es Salaam", "Kano"],
    correct: "Kingston",
    difficulty: 1,
    category: "Geography",
  },
  {
    question: "When did Jamaica receive its independence from England?",
    options: ["1962", "1492", "1963", "1987"],
    correct: "1962",
    difficulty: 2,
    category: "History",
  },
  {
    question: "Kangaroos keep food in their pouches next to their children.",
    options: ["True", "False"],
    correct: "False",
    difficulty: 1,
    category: "Biology",
  },
  {
    question: "In 2013, how much money was lost by Nigerian scams?",
    options: ["$12.7 Billion", "$95 Million", "$956 Million", "$2.7 Billion"],
    correct: "$12.7 Billion",
    difficulty: 2,
    category: "Economics",
  },
  {
    question: "How old was Lyndon B. Johnson when he assumed the role of President of the United States?",
    options: ["55", "50", "60", "54"],
    correct: "55",
    difficulty: 2,
    category: "History",
  },
  {
    question: "In World of Warcraft lore, who organized the creation of the Paladins?",
    options: ["Alonsus Faol", "Uther the Lightbringer", "Alexandros Mograine", "Sargeras, The Daemon Lord"],
    correct: "Alonsus Faol",
    difficulty: 3,
    category: "Video Games",
  },
  {
    question: "In the game \"Subnautica\", a \"Cave Crawler\" will attack you.",
    options: ["True", "False"],
    correct: "True",
    difficulty: 2,
    category: "Video Games",
  },
  {
    question: "What is the name of the device that allows for infinite energy in the anime \"Dimension W\"?",
    options: ["Coils", "Wires", "Collectors", "Tesla"],
    correct: "Coils",
    difficulty: 2,
    category: "Anime",
  },
  {
    question: "What is the name of Cream the Rabbit's mom in the \"Sonic the Hedgehog\" series?",
    options: ["Vanilla", "Peach", "Strawberry", "Mint"],
    correct: "Vanilla",
    difficulty: 2,
    category: "Video Games",
  },
  {
    question: "These two countries held a commonwealth from the 16th to 18th century.",
    options: ["Poland and Lithuania", "Hutu and Rwanda", "North Korea and South Korea", "Bangladesh and Bhutan"],
    correct: "Poland and Lithuania",
    difficulty: 1,
    category: "History",
  },
  {
    question: "Which of these voices wasn't a choice for the House AI in \"The Simpsons Treehouse of Horror\" short, House of Whacks?",
    options: ["George Clooney", "Matthew Perry", "Dennis Miller", "Pierce Brosnan"],
    correct: "George Clooney",
    difficulty: 3,
    category: "TV Shows",
  },
  {
    question: "From which album is the Gorillaz song, \"On Melancholy Hill\" featured?",
    options: ["Plastic Beach", "Demon Days", "Humanz", "The Fall"],
    correct: "Plastic Beach",
    difficulty: 2,
    category: "Music",
  },
  {
    question: "Scotland voted to become an independent country during the referendum from September 2014.",
    options: ["True", "False"],
    correct: "False",
    difficulty: 1,
    category: "Politics",
  },
  {
    question: "In Left 4 Dead, which campaign has the protagonists going through a subway in order to reach a hospital for evacuation?",
    options: ["No Mercy", "Subway Sprint", "Hospital Havoc", "Blood Harvest"],
    correct: "No Mercy",
    difficulty: 2,
    category: "Video Games",
  },
  {
    question: "What was the last colony the UK ceded marking the end of the British Empire?",
    options: ["Hong Kong", "India", "Australia", "Ireland"],
    correct: "Hong Kong",
    difficulty: 3,
    category: "History",
  },
];

function shuffleArray(arr) {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function App() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [timer, setTimer] = useState(45);

  // Shuffle questions once on component mount
  useEffect(() => {
    setQuestions(shuffleArray(questionsData));
  }, []);

  useEffect(() => {
    if (timer > 0 && !showAnswer) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && !showAnswer) {
      setShowAnswer(true);
    }
  }, [timer, showAnswer]);

  const handleAnswer = (option) => {
    setSelected(option);
    setShowAnswer(true);

    if (option === questions[current].correct) {
      setScore((prev) => prev + 1);
    } else {
      setIncorrect((prev) => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
      setSelected(null);
      setShowAnswer(false);
      setTimer(45);
    }
  };

  if (questions.length === 0) return null; // wait for questions to load

  const currentScore = ((score / (current + 1)) * 100).toFixed(0);
  const lowestPossibleScore = ((score / questions.length) * 100).toFixed(0);
  const highestPossibleScore = (
    ((score + (questions.length - current - 1)) / questions.length) *
    100
  ).toFixed(0);

  const progressPercent = (current / questions.length) * 100;

  return (
    <div
      className="app"
      style={{ maxWidth: 600, margin: "auto", padding: 20 }}
    >
      <div className="top-progress" style={{ marginBottom: 10 }}>
        <div
          className="progress-fill"
          style={{
            width: `${progressPercent}%`,
            height: 8,
            backgroundColor: "#4ce718ff",
            borderRadius: 4,
          }}
        ></div>
        <div style={{ marginTop: 5, fontSize: 14, color: "#555" }}>
          {/* Answered: {current} / {questions.length} | Remaining: {questions.length - current} */}
        </div>
      </div>

      <div
        className="quiz-box"
        style={{ border: "1px solid #ddd", padding: 20, borderRadius: 10, background: "white" }}
      >
        <h2 style={{ marginBottom: 10, fontSize: 10, fontWeight: "simibold" }}>
          Category: {questions[current].category}
        </h2>

        <div className="difficulty-inline" style={{ marginBottom: 10, color: "#f39c12", fontSize: 30 }}>
          {"★".repeat(questions[current].difficulty)}
        </div>
        <div className="question" style={{ display: "flex", justifyContent: "space-between" }}>
          <span>
            Question {current + 1} of {questions.length}
          </span>
          <span className="timer">⏱ {timer}s</span>
        </div>

        <p className="question-text" style={{ margin: "20px 0", fontSize: 18 }}>
          {questions[current].question}
        </p>

        <div
          className="options"
          style={{ flexDirection: "column", gap: 10, display: "grid", gridTemplateColumns: "1fr 1fr" }}
        >
          {questions[current].options.map((opt) => (
            <button
              key={opt}
              className={
                showAnswer
                  ? opt === questions[current].correct
                    ? "correct"
                    : opt === selected
                    ? "wrong"
                    : ""
                  : ""
              }
              onClick={() => handleAnswer(opt)}
              disabled={showAnswer}
              style={{
                padding: "10px 15px",
                fontSize: 16,
                cursor: showAnswer ? "default" : "pointer",
                backgroundColor:
                  showAnswer && opt === questions[current].correct
                    ? "#73ec77ff"
                    : showAnswer && opt === selected && opt !== questions[current].correct
                    ? "#f38b86ff"
                    : "#eee",
                border: "none",
                borderRadius: 6,
                color: showAnswer && (opt === questions[current].correct || opt === selected) ? "white" : "#333",
                transition: "background-color 0.3s ease",
                textAlign: "left",
              }}
            >
              {opt}
            </button>
          ))}
        </div>

        {showAnswer && (
          <div className="result" style={{ marginTop: 20, fontSize: 18, fontWeight: "bold", textAlign: "center" }}>
            {selected === questions[current].correct ? (
              <p className="correct-msg" style={{ color: "#4caf50" }}>
                ✅ Correct!
              </p>
            ) : timer === 0 ? (
              <p className="wrong-msg" style={{ color: "#f39c12" }}>
                ⏳ Time's Up!
              </p>
            ) : (
              <p className="wrong-msg" style={{ color: "#f44336" }}>
                ❌ Sorry!
              </p>
            )}

            {current < questions.length - 1 ? (
              <button
                className="next-btn"
                onClick={nextQuestion}
                style={{
                  marginTop: 15,
                  padding: "10px 20px",
                  fontSize: 16,
                  borderRadius: 6,
                  border: "none",
                  backgroundColor: "#2196f3",
                  color: "white",
                  cursor: "pointer",
                  display: "block",
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                Next Question ➡
              </button>
            ) : (
              <p style={{ marginTop: 15 }}>🎉 Quiz Finished</p>
            )}
          </div>
        )}

        <div style={{ marginTop: "178px", height: "1.4rem" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "14px",
              fontWeight: "bold",
            }}
          >
            <span style={{ color: "gray" }}>Score: {currentScore}%</span>
            <span style={{ color: "gray" }}>MaxScore: {highestPossibleScore}%</span>
          </div>

          <div
            style={{
              position: "relative",
              height: "16px",
              backgroundColor: "#eee",
              borderRadius: "6px",
              marginTop: "6px",
              overflow: "hidden",
              display: "flex",
            }}
          >
            {/* Score bar */}
            <div
              style={{
                width: `${lowestPossibleScore}%`,
                backgroundColor: "rgba(241, 73, 73, 0.77)",
                borderTopLeftRadius: "6px",
                borderBottomLeftRadius: "6px",
              }}
            />

            {/* Yellow section */}
            <div
              style={{
                width: `${currentScore - lowestPossibleScore}%`,
                backgroundColor: "rgba(82, 209, 63, 1)",
              }}
            />

            {/* Green section */}
            <div
              style={{
                width: `${highestPossibleScore - currentScore}%`,
                backgroundColor: "rgba(185, 208, 54, 0.99)",
                borderTopRightRadius: "6px",
                borderBottomRightRadius: "6px",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

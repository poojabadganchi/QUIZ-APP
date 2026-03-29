import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const quizData = [
  {
    question: "1. What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    answer: "New Delhi",
  },
  {
    question: "2. Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    answer: "Mars",
  },
  {
    question: "3. Which is the largest ocean in the world?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Pacific Ocean",
      "Arctic Ocean",
    ],
    answer: "Pacific Ocean",
  },
  {
    question: "4. Who wrote the National Anthem of India?",
    options: [
      "Mahatma Gandhi",
      "Rabindranath Tagore",
      "Jawaharlal Nehru",
      "Subhas Chandra Bose",
    ],
    answer: "Rabindranath Tagore",
  },
]

export default function App() {
  const [username, setUsername] = useState("")
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedOption, setSelectedOption] = useState("")
  const [showResult, setShowResult] = useState(false)
  const [questionTime, setQuestionTime] = useState(0)
  const [totalTime, setTotalTime] = useState(0)

  useEffect(() => {
    if (!started || showResult) return

    const timer = setInterval(() => {
      setQuestionTime((prev) => prev + 1)
      setTotalTime((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [started, currentQuestion, showResult])

  const startQuiz = () => {
    if (username.trim() === "") {
      alert("Please enter your name")
      return
    }
    setStarted(true)
  }

  const handleOptionClick = (option) => {
    if (selectedOption) return

    setSelectedOption(option)

    if (option === quizData[currentQuestion].answer) {
      setScore((prev) => prev + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedOption("")
      setQuestionTime(0)
    } else {
      setShowResult(true)
    }
  }

  const restartQuiz = () => {
    setUsername("")
    setStarted(false)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedOption("")
    setShowResult(false)
    setQuestionTime(0)
    setTotalTime(0)
  }

  const currentQuiz = quizData[currentQuestion]

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {!started ? (
        <Card className="w-full max-w-md">
          <CardContent className="p-6 space-y-4">
            <h1 className="text-xl font-bold text-center">
              Welcome to Quiz
            </h1>

            <Input
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <Button className="w-full" onClick={startQuiz}>
              Start Quiz
            </Button>
          </CardContent>
        </Card>
      ) : showResult ? (
        <Card className="w-full max-w-md">
          <CardContent className="p-6 space-y-4 text-center">
            <h2 className="text-xl font-bold">Quiz Completed</h2>

            <p>
              {username}, your score is {score}/{quizData.length}
            </p>

            <p>Total time: {totalTime} sec</p>

            <Button onClick={restartQuiz}>Restart</Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="w-full max-w-xl">
          <CardContent className="p-6 space-y-4">
            <p>Player: {username}</p>
            <p>Time for this question: {questionTime} sec</p>

            <h2 className="font-semibold">
              {currentQuiz.question}
            </h2>

            <div className="grid gap-2">
              {currentQuiz.options.map((option, index) => {
                const isCorrect =
                  selectedOption && option === currentQuiz.answer
                const isWrong =
                  selectedOption === option &&
                  option !== currentQuiz.answer

                return (
                  <Button
                    key={index}
                    variant="outline"
                    onClick={() => handleOptionClick(option)}
                    disabled={!!selectedOption}
                    className={`${isCorrect ? "bg-green-200" : ""} ${
                      isWrong ? "bg-red-200" : ""
                    }`}
                  >
                    {option}
                  </Button>
                )
              })}
            </div>

            <Button
              onClick={nextQuestion}
              disabled={!selectedOption}
              className="w-full"
            >
              {currentQuestion === quizData.length - 1
                ? "Finish"
                : "Next"}
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
"use client"

import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label"
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group"
import { ArrowLeft, ArrowRight, HelpCircle } from "lucide-react"
import { Progress } from "../components/ui/progress"
import { LoadingSpinner } from "../components/LoadingSpinner"

export default function Questions() {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const savedPwd = localStorage.getItem("password")
    if (!savedPwd) {
      navigate("/get-started")
      return
    }

    const savedQuestions = localStorage.getItem("questions")
    if (!savedQuestions) {
      navigate("/user-form")
      return
    }

    const parsedQuestions = JSON.parse(savedQuestions)
    setQuestions(parsedQuestions)

    // Initialize answers array with empty values
    setAnswers(new Array(parsedQuestions.length).fill(null))
  }, [navigate])

  const handleAnswerChange = (value) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestionIndex] = {
      q: questions[currentQuestionIndex].q,
      Choosed: value,
    }
    setAnswers(newAnswers)
  }

  const goToNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const goToPreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const submitAnswers = async () => {
    // Check if all questions are answered
    const allAnswered = answers.every((answer) => answer !== null)
    if (!allAnswered) {
      alert("Please answer all questions before submitting")
      return
    }

    setIsSubmitting(true)
    try {
      const userData = JSON.parse(localStorage.getItem("userData") || "{}")

      const res = await fetch("https://edubuddy-backend-server.onrender.com/getrecommendations", {
        method: "POST",
        body: JSON.stringify({
          PASSWORD: localStorage.getItem("password"),
          userData: {
            name: userData.name,
            location: userData.location,
            cutoff: Number.parseFloat(userData.cutoff),
            "CBSC/BOARD": userData.board,
            "HR.Sec.Course": userData.course,
            favor_districts: userData.favorDistricts.split(",").map((d) => d.trim()),
            interested_colleges: userData.interestedColleges.split(",").map((c) => c.trim()),
            query: userData.query,
          },
          SurveyResult: answers.filter((a) => a !== null),
        }),
        headers: { "Content-Type": "application/json" },
      })
      const data = await res.json()

      // Store recommendation in localStorage
      localStorage.setItem("recommendation", JSON.stringify(data.recommendation))

      navigate("/recommendation")
    } catch (error) {
      console.error("Error getting recommendations:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const currentAnswer = answers[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white border-b py-4">
        <div className="container mx-auto px-4 flex items-center">
          <Link to="/user-form" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Form</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold text-center">
              Question {currentQuestionIndex + 1} of {questions.length}
            </CardTitle>
            <CardDescription className="text-purple-100 text-center">
              Help us understand your preferences
            </CardDescription>
            <Progress value={progress} className="mt-2 h-2 bg-purple-400" />
          </CardHeader>

          <CardContent className="p-6">
            <div className="space-y-6">
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <HelpCircle className="h-6 w-6 text-purple-600" />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium">{currentQuestion.q}</h3>

                <RadioGroup
                  value={currentAnswer?.Choosed || ""}
                  onValueChange={handleAnswerChange}
                  className="space-y-3"
                >
                  {Object.entries(currentQuestion.options).map(([key, value]) => (
                    <div key={key} className="flex items-center space-x-2 border p-3 rounded-md hover:bg-gray-50">
                      <RadioGroupItem value={value} id={`option-${key}`} />
                      <Label htmlFor={`option-${key}`} className="flex-1 cursor-pointer">
                        {value}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-6 pt-0 flex justify-between">
            <Button variant="outline" onClick={goToPreviousQuestion} disabled={currentQuestionIndex === 0}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            {currentQuestionIndex < questions.length - 1 ? (
              <Button
                onClick={goToNextQuestion}
                disabled={!currentAnswer}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={submitAnswers}
                disabled={isSubmitting || !currentAnswer}
                className="bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <>
                    <LoadingSpinner className="mr-2" />
                    Submitting...
                  </>
                ) : (
                  "Submit All Answers"
                )}
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}


"use client"

import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { ArrowLeft, CheckCircle, GraduationCap, School, BookOpen } from "lucide-react"
import { LoadingSpinner } from "../components/LoadingSpinner"

export default function Recommendation() {
  const navigate = useNavigate()
  const [recommendation, setRecommendation] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedPwd = localStorage.getItem("password")
    if (!savedPwd) {
      navigate("/get-started")
      return
    }

    const savedRecommendation = localStorage.getItem("recommendation")
    if (!savedRecommendation) {
      navigate("/questions")
      return
    }

    setRecommendation(JSON.parse(savedRecommendation))
    setIsLoading(false)
  }, [navigate])

  const resetAndStartOver = () => {
    // Keep the password but clear other data
    const password = localStorage.getItem("password")
    localStorage.clear()
    localStorage.setItem("password", password || "")
    navigate("/user-form")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white border-b py-4">
        <div className="container mx-auto px-4 flex items-center">
          <Link to="/questions" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Questions</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold text-center">Your Personalized Recommendation</CardTitle>
            <CardDescription className="text-purple-100 text-center">
              Based on your profile and preferences
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <div className="space-y-6">
              <div className="flex justify-center mb-6">
                <div className="bg-green-100 p-4 rounded-full">
                  <CheckCircle className="h-8 w-8 text-green-600" />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <BookOpen className="h-5 w-5 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold">Recommended Course</h3>
                  </div>
                  <p className="text-xl font-bold text-purple-700">{recommendation?.course}</p>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <School className="h-5 w-5 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold">Recommended College</h3>
                  </div>
                  <p className="text-xl font-bold text-blue-700">{recommendation?.college}</p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gray-200 p-2 rounded-full">
                    <GraduationCap className="h-5 w-5 text-gray-700" />
                  </div>
                  <h3 className="text-lg font-semibold">Why This Recommendation</h3>
                </div>
                <p className="text-gray-700">{recommendation?.reason}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="text-lg font-semibold text-green-700 mb-2">Next Steps</h3>
                <ul className="list-disc list-inside space-y-2 text-green-700">
                  <li>Research more about the recommended course and college</li>
                  <li>Visit the college website for admission details</li>
                  <li>Prepare necessary documents for application</li>
                  <li>Reach out to current students or alumni for insights</li>
                </ul>
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-6 pt-0 flex justify-center">
            <Button onClick={resetAndStartOver} className="bg-purple-600 hover:bg-purple-700">
              Start Over
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}


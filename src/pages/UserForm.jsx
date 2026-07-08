"use client"

import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { Textarea } from "../components/ui/textarea"
import { Label } from "../components/ui/label"
import { ArrowLeft, User } from "lucide-react"
import { LoadingSpinner } from "../components/LoadingSpinner"

export default function UserForm() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState({
    name: "",
    location: "",
    cutoff: "",
    board: "",
    course: "",
    favorDistricts: "",
    interestedColleges: "",
    query: "",
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const savedPwd = localStorage.getItem("password")
    const savedUsername = localStorage.getItem("username")

    if (!savedPwd) {
      navigate("/get-started")
      return
    }

    if (savedUsername) {
      setUserData((prev) => ({ ...prev, name: savedUsername }))
    }
  }, [navigate])

  const handleInputChange = (e) => {
    const { id, value } = e.target
    setUserData((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (
      !userData.name ||
      !userData.location ||
      !userData.cutoff ||
      !userData.board ||
      !userData.course ||
      !userData.favorDistricts ||
      !userData.interestedColleges ||
      !userData.query
    ) {
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("https://edubuddy-backend-server.onrender.com/generateQuestions", {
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
        }),
        headers: { "Content-Type": "application/json" },
      })
      const data = await res.json()

      // Store questions and user data in localStorage
      localStorage.setItem("questions", JSON.stringify(data.questions))
      localStorage.setItem("userData", JSON.stringify(userData))

      navigate("/questions")
    } catch (error) {
      console.error("Error generating questions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 to-blue-50">
      <header className="bg-white border-b py-4">
        <div className="container mx-auto px-4 flex items-center">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back to Home</span>
          </Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold text-center">Tell Us About Yourself</CardTitle>
            <CardDescription className="text-purple-100 text-center">
              We'll use this information to provide personalized recommendations
            </CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      type="text"
                      id="name"
                      placeholder="Your full name"
                      required
                      maxLength={100}
                      value={userData.name}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      type="text"
                      id="location"
                      placeholder="Your current location"
                      required
                      maxLength={100}
                      value={userData.location}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cutoff">Cutoff Score</Label>
                    <Input
                      type="number"
                      id="cutoff"
                      placeholder="Your cutoff score"
                      required
                      max={9999999999}
                      value={userData.cutoff}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="board">CBSC/BOARD</Label>
                    <Input
                      type="text"
                      id="board"
                      placeholder="Your board (e.g., CBSE, State Board)"
                      required
                      maxLength={50}
                      value={userData.board}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="course">HR.Sec.Course</Label>
                    <Input
                      type="text"
                      id="course"
                      placeholder="Your higher secondary course"
                      required
                      maxLength={50}
                      value={userData.course}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="favorDistricts">Favor Districts</Label>
                    <Input
                      type="text"
                      id="favorDistricts"
                      placeholder="Districts you prefer (comma separated)"
                      required
                      value={userData.favorDistricts}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interestedColleges">Interested Colleges</Label>
                  <Input
                    type="text"
                    id="interestedColleges"
                    placeholder="Colleges you're interested in (comma separated)"
                    required
                    value={userData.interestedColleges}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="query">Your Query</Label>
                  <Textarea
                    id="query"
                    placeholder="Any specific questions or requirements"
                    required
                    maxLength={200}
                    value={userData.query}
                    onChange={handleInputChange}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <LoadingSpinner className="mr-2" />
                      Processing...
                    </>
                  ) : (
                    "Continue to Questions"
                  )}
                </Button>
              </form>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


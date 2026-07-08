"use client"

import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { Label } from "../components/ui/label"
import { AlertCircle, ArrowLeft, Lock } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert"
import { LoadingSpinner } from "../components/LoadingSpinner"

export default function GetStarted() {
  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [passwordError, setPasswordError] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const savedPwd = localStorage.getItem("password")
    if (savedPwd) {
      navigate("/user-form")
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!username || !password) {
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch("https://edubuddy-backend-server.onrender.com/check", {
        method: "POST",
        body: JSON.stringify({ PASSWORD: password }),
        headers: { "Content-Type": "application/json" },
      })
      const data = await res.text()

      if (data.trim() === "ok") {
        localStorage.setItem("username", username)
        localStorage.setItem("password", password)
        navigate("/user-form")
      } else {
        setPasswordError(true)
      }
    } catch (error) {
      console.error("Error checking password:", error)
      setPasswordError(true)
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
        <Card className="w-full max-w-md shadow-lg border-0">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-xl font-bold text-center">Get Started</CardTitle>
            <CardDescription className="text-purple-100 text-center">Enter your details to begin</CardDescription>
          </CardHeader>

          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex justify-center mb-4">
                <div className="bg-purple-100 p-3 rounded-full">
                  <Lock className="h-6 w-6 text-purple-600" />
                </div>
              </div>

              {passwordError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>Invalid password. Please try again.</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Your Name</Label>
                  <Input
                    id="username"
                    placeholder="Enter your name"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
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
                      Verifying...
                    </>
                  ) : (
                    "Continue"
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


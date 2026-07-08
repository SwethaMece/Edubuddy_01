import { Link } from "react-router-dom"
import { GraduationCap, BookOpen, School, ArrowRight } from "lucide-react"
import { Button } from "../components/ui/button"
import { Card, CardContent } from "../components/ui/card"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 bg-white border-b">
        <div className="container flex items-center justify-between h-16 px-4 mx-auto">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-purple-600" />
            <span className="text-xl font-bold">EduBuddy</span>
          </div>
          <nav className="hidden space-x-6 md:flex">
            <a href="/" className="text-sm font-medium transition-colors hover:text-purple-600">
              Home
            </a>
            <a href="#features" className="text-sm font-medium transition-colors hover:text-purple-600">
              Features
            </a>
            <a href="#how-it-works" className="text-sm font-medium transition-colors hover:text-purple-600">
              How It Works
            </a>
            <a href="#contact" className="text-sm font-medium transition-colors hover:text-purple-600">
              Contact Us
            </a>
          </nav>
          <Link to="/get-started">
            <Button className="bg-purple-600 hover:bg-purple-700">Get Started</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col items-center max-w-3xl mx-auto text-center">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                Find Your <span className="text-purple-600">Perfect Course</span> and College
              </h1>
              <p className="mt-6 text-xl text-gray-600">
                EduBuddy helps you discover the ideal educational path based on your preferences, academic performance,
                and career goals.
              </p>
              <div className="mt-10">
                <Link to="/get-started">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <h2 className="mb-12 text-3xl font-bold text-center">Why Choose EduBuddy?</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-purple-100">
                    <BookOpen className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Personalized Recommendations</h3>
                  <p className="text-gray-600">
                    Get course and college recommendations tailored to your academic profile, interests, and location
                    preferences.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-purple-100">
                    <School className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Expert Insights</h3>
                  <p className="text-gray-600">
                    Our system is built on data from educational experts and considers the latest trends in higher
                    education.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-md">
                <CardContent className="p-6">
                  <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-purple-100">
                    <GraduationCap className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold">Future-Ready Guidance</h3>
                  <p className="text-gray-600">
                    We consider career prospects and industry demand to recommend courses that prepare you for the
                    future job market.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="py-16 bg-purple-50">
          <div className="container px-4 mx-auto">
            <h2 className="mb-12 text-3xl font-bold text-center">How It Works</h2>
            <div className="grid max-w-4xl gap-8 mx-auto md:grid-cols-4">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 font-bold text-white bg-purple-600 rounded-full">
                  1
                </div>
                <h3 className="mb-2 text-lg font-semibold">Create Profile</h3>
                <p className="text-sm text-gray-600">Enter your academic details and preferences</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 font-bold text-white bg-purple-600 rounded-full">
                  2
                </div>
                <h3 className="mb-2 text-lg font-semibold">Answer Questions</h3>
                <p className="text-sm text-gray-600">Complete a short survey about your interests</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 font-bold text-white bg-purple-600 rounded-full">
                  3
                </div>
                <h3 className="mb-2 text-lg font-semibold">Get Recommendations</h3>
                <p className="text-sm text-gray-600">Receive personalized course and college suggestions</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center w-12 h-12 mb-4 font-bold text-white bg-purple-600 rounded-full">
                  4
                </div>
                <h3 className="mb-2 text-lg font-semibold">Make Decisions</h3>
                <p className="text-sm text-gray-600">Use our insights to choose your educational path</p>
              </div>
            </div>
            <div className="mt-12 text-center">
              <Link to="/get-started">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                  Start Your Journey
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 bg-white">
          <div className="container px-4 mx-auto">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="mb-6 text-3xl font-bold">Contact Us</h2>
              <p className="mb-8 text-lg text-gray-600">
                Have questions or need assistance? Our team is here to help you navigate your educational journey.
              </p>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="p-4 rounded-lg bg-purple-50">
                  <h3 className="mb-2 font-semibold">Email</h3>
                  <p className="text-purple-600">support@edubuddy.com</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-50">
                  <h3 className="mb-2 font-semibold">Phone</h3>
                  <p className="text-purple-600">+91 98765 43210</p>
                </div>
                <div className="p-4 rounded-lg bg-purple-50">
                  <h3 className="mb-2 font-semibold">Address</h3>
                  <p className="text-purple-600">123 Education St, Chennai</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-gray-500 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center justify-center mb-4 space-x-2">
            <GraduationCap className="w-5 h-5 text-purple-600" />
            <span className="text-lg font-bold">EduBuddy</span>
          </div>
          <p className="mb-4">Helping students find their perfect educational path</p>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-purple-600">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-purple-600">
              Terms of Service
            </a>
            <a href="#contact" className="text-gray-400 hover:text-purple-600">
              Contact
            </a>
          </div>
          <p className="mt-6 text-sm">© 2023 EduBuddy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}


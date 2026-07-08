import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import GetStarted from "./pages/GetStarted"
import UserForm from "./pages/UserForm"
import Questions from "./pages/Questions"
import Recommendation from "./pages/Recommendation"
import "./styles/globals.css"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/get-started" element={<GetStarted />} />
        <Route path="/user-form" element={<UserForm />} />
        <Route path="/questions" element={<Questions />} />
        <Route path="/recommendation" element={<Recommendation />} />
      </Routes>
    </Router>
  )
}

export default App


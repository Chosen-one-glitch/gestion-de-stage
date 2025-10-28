import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import App from "./app"
import HomePage from "./app/page"
import LoginPage from "./app/login/page"
import InternshipsPage from "./app/internships/page"
import StudentsPage from "./app/students/page"
import TutorsPage from "./app/tutors/page"
import FilesPage from "./app/files/page"
import ValidationPage from "./app/validation/page"
import SettingsPage from "./app/settings/page"
import "./app/globals.css"

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/internships" element={<InternshipsPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/tutors" element={<TutorsPage />} />
          <Route path="/files" element={<FilesPage />} />
          <Route path="/validation" element={<ValidationPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </Router>
    </App>
  </React.StrictMode>,
)

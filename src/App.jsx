import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectPage from './pages/ProjectPage.jsx'
import EducationPage from './pages/EducationPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

// The header and the footer are the same on every page.
// Routes chooses which page to show from the address.
function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:id" element={<ProjectPage />} />
          <Route path="/education" element={<EducationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App

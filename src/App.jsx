import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ReactLenis } from 'lenis/react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import Welcome from './components/Welcome'
import './App.css'

function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    // Check if user has already seen welcome screen this session
    return !sessionStorage.getItem('hasSeenWelcome');
  });

  const handleWelcomeComplete = () => {
    sessionStorage.setItem('hasSeenWelcome', 'true');
    setShowWelcome(false);
  };

  return (
    <Router>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <Welcome onComplete={handleWelcomeComplete} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <ReactLenis root options={{
          lerp: 0.05,
          duration: 2.5,
          smoothWheel: true,
          wheelMultiplier: 1.2,
          touchMultiplier: 2,
          infinite: false,
        }}>
          <div className="portfolio-container">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </ReactLenis>
      )}
    </Router>
  )
}

export default App

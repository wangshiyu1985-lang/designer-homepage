import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import WorkDetail from './WorkDetail.tsx'
import NoteDetail from './NoteDetail.tsx'

function AnimatedRoutes() {
  const location = useLocation()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [stage, setStage] = useState<'fadeIn' | 'fadeOut'>('fadeIn')

  useEffect(() => {
    if (location.pathname !== displayLocation.pathname) {
      setStage('fadeOut')
    }
  }, [location, displayLocation])

  return (
    <div
      className={`page-wrap page-wrap--${stage}`}
      onAnimationEnd={() => {
        if (stage === 'fadeOut') {
          setDisplayLocation(location)
          setStage('fadeIn')
        }
      }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<App />} />
        <Route path="/work/:id" element={<WorkDetail />} />
        <Route path="/note/:id" element={<NoteDetail />} />
      </Routes>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  </StrictMode>,
)

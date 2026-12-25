import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { DemoBanner } from './components/DemoBanner'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { ScrollToTop } from './components/SeoHead'
import { AboutPage } from './pages/AboutPage'
import { CalculatorPage } from './pages/CalculatorPage'
import { ConsultationPage } from './pages/ConsultationPage'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ServicesPage } from './pages/ServicesPage'

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-[#F6F3EC] text-[#1C1A17]">
        <DemoBanner />
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/proyek" element={<ProjectsPage />} />
            <Route path="/proyek/:slug" element={<ProjectDetailPage />} />
            <Route path="/layanan" element={<ServicesPage />} />
            <Route path="/kalkulator" element={<CalculatorPage />} />
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="/konsultasi" element={<ConsultationPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App

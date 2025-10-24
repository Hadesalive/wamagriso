import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ContentProvider } from './contexts/ContentContext'
import EnhancedHomePage from './EnhancedHomePage'

// About Pages
import OurStoryPage from './pages/about/OurStoryPage'
import MissionVisionPage from './pages/about/MissionVisionPage'
import AboutPage from './pages/AboutPage'

// Academic Pages
import ProgramsPage from './pages/academics/ProgramsPage'

// Portal Pages
import ParentPortalPage from './pages/portals/ParentPortalPage'
import StudentPortalPage from './pages/portals/StudentPortalPage'

// News Pages
import NewsPage from './pages/NewsPage'
import NewsDetailsPage from './pages/NewsDetailsPage'

// Alumni Pages
import AlumniPage from './pages/AlumniPage'

// Student Life Pages
import ClubsPage from './pages/student-life/ClubsPage'
import SportsPage from './pages/student-life/SportsPage'
import GovernmentPage from './pages/student-life/GovernmentPage'
import CounselingPage from './pages/student-life/CounselingPage'
import ArtsPage from './pages/student-life/ArtsPage'
import ServicePage from './pages/student-life/ServicePage'
import TutoringPage from './pages/student-life/TutoringPage'

// Admissions Pages
import RequirementsPage from './pages/admissions/RequirementsPage'
import ApplyPage from './pages/admissions/ApplyPage'
import TuitionPage from './pages/admissions/TuitionPage'

// Academics Pages
import JuniorSecondaryPage from './pages/academics/JuniorSecondaryPage'
import SeniorSecondaryPage from './pages/academics/SeniorSecondaryPage'
import WASSCEPage from './pages/academics/WASSCEPage'

// Test Component (disabled for now)
// import CMSIntegrationTest from './components/CMSIntegrationTest'

function AppWithRouter() {
  return (
    <ContentProvider>
      <Router>
        <Routes>
                  {/* Home */}
        <Route path="/" element={<EnhancedHomePage />} />
        
        {/* Test Route (disabled for now) */}
        {/* <Route path="/test" element={<CMSIntegrationTest />} /> */}
        
        {/* About Routes */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/about/story" element={<OurStoryPage />} />
        <Route path="/about/mission" element={<MissionVisionPage />} />
        
        {/* Academic Routes */}
        <Route path="/academics/programs" element={<ProgramsPage />} />
        
        {/* Portal Routes */}
        <Route path="/parents" element={<ParentPortalPage />} />
        <Route path="/students" element={<StudentPortalPage />} />
        
        {/* News Routes */}
        <Route path="/news" element={<NewsPage />} />
        <Route path="/news/:id" element={<NewsDetailsPage />} />
        
        {/* Alumni Routes */}
        <Route path="/alumni" element={<AlumniPage />} />
        
        {/* Student Life Routes */}
        <Route path="/life/clubs" element={<ClubsPage />} />
        <Route path="/life/sports" element={<SportsPage />} />
        <Route path="/life/government" element={<GovernmentPage />} />
        <Route path="/life/counseling" element={<CounselingPage />} />
        <Route path="/life/arts" element={<ArtsPage />} />
        <Route path="/life/service" element={<ServicePage />} />
        <Route path="/life/tutoring" element={<TutoringPage />} />
        
        {/* Admissions Routes */}
        <Route path="/admissions/requirements" element={<RequirementsPage />} />
        <Route path="/admissions/apply" element={<ApplyPage />} />
        <Route path="/admissions/tuition" element={<TuitionPage />} />
        
        {/* Academics Routes */}
        <Route path="/academics/junior" element={<JuniorSecondaryPage />} />
        <Route path="/academics/senior" element={<SeniorSecondaryPage />} />
        <Route path="/academics/wassce" element={<WASSCEPage />} />
        
        {/* Fallback route for unmatched paths */}
        <Route path="*" element={<EnhancedHomePage />} />
        </Routes>
      </Router>
    </ContentProvider>
  )
}

export default AppWithRouter
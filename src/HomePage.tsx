import React from 'react'
import { Box } from '@mui/material'
import EnhancedNavigation from './components/EnhancedNavigation'
import EnhancedHeroSection from './components/EnhancedHeroSection'
import StatsSection from './components/StatsSection'
import ProgramsSection from './components/ProgramsSection'
import FacultySection from './components/FacultySection'
import CommunityImpact from './components/CommunityImpact'
import VisualShowcase from './components/VisualShowcase'
import TestimonialsSection from './components/TestimonialsSection'
import ContactSection from './components/ContactSection'
import EnhancedFooter from './components/EnhancedFooter'

function HomePage() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <EnhancedNavigation />
      <EnhancedHeroSection />
      <StatsSection />
      <ProgramsSection />
      <FacultySection />
      <CommunityImpact />
      <VisualShowcase />
      <TestimonialsSection />
      <ContactSection />
      <EnhancedFooter />
    </Box>
  )
}

export default HomePage
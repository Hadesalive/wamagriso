import React from 'react'
import { Box, Container, Typography } from '@mui/material'

const StatsSection: React.FC = () => {
  const stats = [
    {
      number: '40+',
      label: 'Years',
      description: 'of educational excellence',
      accentColor: '#10b981', // Hero green
      bgGradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
    },
    {
      number: '500+',
      label: 'Alumni',
      description: 'worldwide achievers',
      accentColor: '#059669', // Darker green
      bgGradient: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)'
    },
    {
      number: '70+',
      label: 'Faculty',
      description: 'dedicated educators',
      accentColor: '#047857', // Deep green
      bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
    }
  ]

  return (
    <Box sx={{ 
      py: { xs: 10, md: 16 }, 
      bgcolor: '#fafafa',
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #e5e7eb 50%, transparent 100%)',
        zIndex: 1
      }
    }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 10 }}>
          <Typography
            variant="h2"
            sx={{
              color: '#0f172a',
              mb: 3,
              fontWeight: 700,
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              letterSpacing: '-0.03em',
              fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
              position: 'relative',
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-12px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '80px',
                height: '4px',
                background: 'linear-gradient(90deg, #10b981 0%, #059669 50%, #047857 100%)',
                borderRadius: '2px'
              }
            }}
          >
            Our Legacy
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#475569',
              maxWidth: '700px',
              mx: 'auto',
              fontSize: '1.25rem',
              fontWeight: 500,
              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              lineHeight: 1.6,
              opacity: 0.9
            }}
          >
            Four decades of shaping futures through education, innovation, and unwavering commitment to excellence.
          </Typography>
        </Box>

        <Box 
          sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, 
            gap: { xs: 4, md: 6 },
            position: 'relative'
          }}
        >
          {stats.map((stat, index) => (
            <Box
              key={index}
              sx={{
                textAlign: 'center',
                p: { xs: 4, md: 5 },
                borderRadius: '24px',
                background: stat.bgGradient,
                border: '1px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.1)',
                  '& .stat-number': {
                    transform: 'scale(1.05)',
                    color: stat.accentColor
                  }
                },
              }}
            >
              {/* Large number - the focus */}
              <Typography
                className="stat-number"
                sx={{
                  fontSize: { xs: '3.5rem', md: '4.5rem' },
                  fontWeight: 800,
                  color: '#0f172a',
                  lineHeight: 1,
                  mb: 2,
                  letterSpacing: '-0.04em',
                  fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                }}
              >
                {stat.number}
              </Typography>
              
              {/* Label */}
              <Typography
                sx={{
                  fontSize: '1.75rem',
                  fontWeight: 600,
                  color: '#1e293b',
                  mb: 2,
                  fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  letterSpacing: '-0.01em'
                }}
              >
                {stat.label}
              </Typography>
              
              {/* Description */}
              <Typography
                sx={{
                  fontSize: '1.1rem',
                  color: '#64748b',
                  fontWeight: 500,
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  lineHeight: 1.5,
                  maxWidth: '200px',
                  mx: 'auto'
                }}
              >
                {stat.description}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Bottom accent line */}
        <Box sx={{ 
          textAlign: 'center', 
          mt: 8,
          '&::before': {
            content: '""',
            display: 'inline-block',
            width: '120px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #cbd5e1 50%, transparent 100%)',
            borderRadius: '1px'
          }
        }} />
      </Container>
    </Box>
  )
}

export default StatsSection

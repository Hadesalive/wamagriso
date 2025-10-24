import React from 'react'
import { Box, Container, Typography, Grid } from '@mui/material'

const AchievementSpotlight: React.FC = () => {
  return (
    <Box sx={{ 
      py: { xs: 10, md: 16 }, 
      bgcolor: '#f8fafc',
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent 0%, #e2e8f0 50%, transparent 100%)',
        zIndex: 1
      }
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 8 }} alignItems="center">
          {/* Left Column - Achievement Card */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: { xs: 5, md: 6 },
                borderRadius: '24px',
                textAlign: 'center',
                background: 'linear-gradient(135deg, #475569 0%, #334155 50%, #1e293b 100%)',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1), 0 8px 16px rgba(0, 0, 0, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              }}
            >
              {/* Subtle background pattern */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  opacity: 0.05,
                  backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.8) 0%, transparent 50%),
                                   radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.6) 0%, transparent 50%)`,
                }}
              />

              {/* Content */}
              <Box sx={{ position: 'relative', zIndex: 1 }}>
                {/* Main headline */}
                <Typography
                  sx={{
                    color: '#ffffff',
                    fontSize: { xs: '2rem', md: '2.5rem' },
                    fontWeight: 600,
                    mb: 3,
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  }}
                >
                  Kadijah Yawa Joe
                </Typography>

                {/* Achievement description */}
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: { xs: '1.125rem', md: '1.25rem' },
                    fontWeight: 400,
                    mb: 4,
                    maxWidth: '400px',
                    mx: 'auto',
                    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                    lineHeight: 1.5,
                  }}
                >
                  Topped the NPSE with an exceptional T-score of 346
                </Typography>

                {/* Score display */}
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 2,
                    p: 3,
                    borderRadius: '16px',
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                  }}
                >
                  <Typography
                    sx={{
                      color: '#ffffff',
                      fontSize: { xs: '3rem', md: '3.5rem' },
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: '-0.02em',
                      fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    346
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: '1.25rem',
                      fontWeight: 400,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                    }}
                  >
                    T-Score
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* Right Column - Typography Content */}
          <Grid item xs={12} md={6}>
            <Box sx={{ pl: { xs: 0, md: 2 } }}>
              {/* Section Title */}
              <Typography
                variant="h2"
                sx={{
                  color: '#0f172a',
                  mb: 3,
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', md: '3rem' },
                  letterSpacing: '-0.03em',
                  fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: '-12px',
                    left: 0,
                    width: '60px',
                    height: '4px',
                    background: 'linear-gradient(90deg, #475569 0%, #334155 100%)',
                    borderRadius: '2px'
                  }
                }}
              >
                Academic Excellence
              </Typography>

              {/* Main Description */}
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  maxWidth: '500px',
                  fontSize: '1.25rem',
                  fontWeight: 500,
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  lineHeight: 1.6,
                  mb: 4,
                  opacity: 0.9
                }}
              >
                Our commitment to nurturing exceptional talent has consistently produced outstanding results, with students achieving remarkable scores that set new benchmarks in primary education.
              </Typography>

              {/* Achievement Stats */}
              <Box sx={{ mb: 4 }}>
                <Typography
                  sx={{
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: '#1e293b',
                    mb: 2,
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  }}
                >
                  Recent Achievements:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Typography
                    sx={{
                      fontSize: '1rem',
                      color: '#64748b',
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}
                  >
                    <span style={{ color: '#475569', fontWeight: 600 }}>•</span>
                    NPSE Top Scorer: T-Score 346
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '1rem',
                      color: '#64748b',
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}
                  >
                    <span style={{ color: '#475569', fontWeight: 600 }}>•</span>
                    95% Pass Rate in National Examinations
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '1rem',
                      color: '#64748b',
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1
                    }}
                  >
                    <span style={{ color: '#475569', fontWeight: 600 }}>•</span>
                    Consistent Excellence for 40+ Years
                  </Typography>
                </Box>
              </Box>

              {/* Call to Action */}
              <Typography
                sx={{
                  fontSize: '1.125rem',
                  fontWeight: 500,
                  color: '#334155',
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  fontStyle: 'italic',
                  opacity: 0.8
                }}
              >
                "Excellence is not a destination, it's a journey we walk together with every student."
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Bottom accent line */}
        <Box sx={{ 
          textAlign: 'center', 
          mt: 8,
          '&::before': {
            content: '""',
            display: 'inline-block',
            width: '100px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent 0%, #cbd5e1 50%, transparent 100%)',
            borderRadius: '1px'
          }
        }} />
      </Container>
    </Box>
  )
}

export default AchievementSpotlight

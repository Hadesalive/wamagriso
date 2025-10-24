import React from 'react'
import { Box, Container, Typography, Grid } from '@mui/material'

const CommunityImpact: React.FC = () => {
  const initiatives = [
    {
      title: 'Digital Inclusion',
      description: 'Bridging the digital divide through technology donations from OSL Foundation.',
      partner: 'OSL Foundation',
      impact: 'Technology Access',
      accentColor: '#475569', // Slate
      bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
    },
    {
      title: 'Clean Water',
      description: 'Providing clean water access through sustainable infrastructure development.',
      partner: 'Engineers Without Borders',
      impact: 'Water Access',
      accentColor: '#334155', // Darker slate
      bgGradient: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)'
    }
  ]

  return (
    <Box 
      sx={{ 
        py: { xs: 10, md: 16 }, 
        position: 'relative',
        bgcolor: '#f1f5f9',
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
      }}
    >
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
                background: 'linear-gradient(90deg, #475569 0%, #334155 100%)',
                borderRadius: '2px'
              }
            }}
          >
            Community Impact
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
            Building stronger communities through strategic partnerships and sustainable initiatives.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          {initiatives.map((initiative, index) => (
            <Grid item xs={12} lg={6} key={index}>
              <Box
                sx={{
                  height: '100%',
                  p: { xs: 5, md: 6 },
                  borderRadius: '24px',
                  background: initiative.bgGradient,
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.1)',
                  },
                }}
              >
                {/* Title */}
                <Typography
                  sx={{
                    fontSize: '1.875rem',
                    fontWeight: 600,
                    color: '#0f172a',
                    mb: 3,
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {initiative.title}
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    color: '#475569',
                    lineHeight: 1.6,
                    fontSize: '1.125rem',
                    mb: 5,
                    fontWeight: 500,
                    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                    letterSpacing: '0.01em'
                  }}
                >
                  {initiative.description}
                </Typography>

                {/* Partner and Impact - Enhanced presentation */}
                <Box
                  sx={{
                    pt: 4,
                    borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                  }}
                >
                  <Grid container spacing={3}>
                    <Grid item xs={6}>
                      <Typography
                        sx={{
                          color: '#64748b',
                          fontSize: '0.875rem',
                          mb: 1,
                          fontWeight: 500,
                          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                          textTransform: 'uppercase',
                          letterSpacing: '0.02em'
                        }}
                      >
                        Partner
                      </Typography>
                      <Typography
                        sx={{
                          color: '#0f172a',
                          fontSize: '1.125rem',
                          fontWeight: 600,
                          fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                        }}
                      >
                        {initiative.partner}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography
                        sx={{
                          color: '#64748b',
                          fontSize: '0.875rem',
                          mb: 1,
                          fontWeight: 500,
                          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                          textTransform: 'uppercase',
                          letterSpacing: '0.02em'
                        }}
                      >
                        Impact Area
                      </Typography>
                      <Typography
                        sx={{
                          color: '#0f172a',
                          fontSize: '1.125rem',
                          fontWeight: 600,
                          fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                        }}
                      >
                        {initiative.impact}
                      </Typography>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Grid>
          ))}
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

export default CommunityImpact

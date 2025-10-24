import React from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, Chip } from '@mui/material'
import { School, Science, Language, Palette, Calculate, Public } from '@mui/icons-material'

const ProgramsSection: React.FC = () => {
  const programs = [
    {
      icon: <School sx={{ fontSize: 32, color: '#10b981' }} />,
      title: 'Primary Education',
      description: 'Comprehensive foundation program covering core subjects with modern teaching methodologies.',
      features: ['Core Subjects', 'Modern Methods', 'Foundation Skills'],
      level: 'Foundation',
      color: '#10b981'
    },
    {
      icon: <Science sx={{ fontSize: 32, color: '#10b981' }} />,
      title: 'STEM Program',
      description: 'Science, Technology, Engineering, and Mathematics with hands-on laboratory experiences.',
      features: ['Lab Work', 'Problem Solving', 'Innovation'],
      level: 'Advanced',
      color: '#10b981'
    },
    {
      icon: <Language sx={{ fontSize: 32, color: '#f59e0b' }} />,
      title: 'Language Arts',
      description: 'English language mastery with literature, writing, and communication skills development.',
      features: ['Literature', 'Writing', 'Communication'],
      level: 'Core',
      color: '#f59e0b'
    },
    {
      icon: <Palette sx={{ fontSize: 32, color: '#8b5cf6' }} />,
      title: 'Creative Arts',
      description: 'Visual arts, music, and drama programs fostering creativity and self-expression.',
      features: ['Visual Arts', 'Music', 'Drama'],
      level: 'Enrichment',
      color: '#8b5cf6'
    },
    {
      icon: <Calculate sx={{ fontSize: 32, color: '#ef4444' }} />,
      title: 'Mathematics',
      description: 'Advanced mathematics curriculum with practical applications and problem-solving focus.',
      features: ['Problem Solving', 'Practical Math', 'Critical Thinking'],
      level: 'Core',
      color: '#ef4444'
    },
    {
      icon: <Public sx={{ fontSize: 32, color: '#06b6d4' }} />,
      title: 'Social Studies',
      description: 'World history, geography, and civic education for global citizenship awareness.',
      features: ['History', 'Geography', 'Civics'],
      level: 'Core',
      color: '#06b6d4'
    }
  ]

  return (
    <Box sx={{ 
      py: { xs: 10, md: 16 }, 
      bgcolor: '#ffffff',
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
        <Box sx={{ textAlign: 'center', mb: 12 }}>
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
                background: 'linear-gradient(90deg, #10b981 0%, #10b981 50%, #8b5cf6 100%)',
                borderRadius: '2px'
              }
            }}
          >
            Academic Programs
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
            Comprehensive curriculum designed to nurture well-rounded individuals with strong academic foundations and creative thinking skills.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {programs.map((program, index) => (
            <Grid item xs={12} sm={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '20px',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                    '& .program-icon': {
                      transform: 'scale(1.1) rotate(5deg)',
                    }
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Icon and Level */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                    <Box
                      className="program-icon"
                      sx={{
                        p: 2,
                        borderRadius: '16px',
                        bgcolor: `${program.color}15`,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {program.icon}
                    </Box>
                    <Chip
                      label={program.level}
                      size="small"
                      sx={{
                        bgcolor: `${program.color}20`,
                        color: program.color,
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        height: '24px',
                      }}
                    />
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h5"
                    sx={{
                      color: '#0f172a',
                      mb: 2,
                      fontWeight: 600,
                      fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {program.title}
                  </Typography>

                  {/* Description */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748b',
                      mb: 3,
                      lineHeight: 1.6,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '0.875rem'
                    }}
                  >
                    {program.description}
                  </Typography>

                  {/* Features */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {program.features.map((feature, idx) => (
                      <Chip
                        key={idx}
                        label={feature}
                        size="small"
                        sx={{
                          bgcolor: '#f1f5f9',
                          color: '#475569',
                          fontWeight: 500,
                          fontSize: '0.75rem',
                          height: '24px',
                          '&:hover': {
                            bgcolor: '#e2e8f0',
                          }
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Bottom accent line */}
        <Box sx={{ 
          textAlign: 'center', 
          mt: 10,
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

export default ProgramsSection

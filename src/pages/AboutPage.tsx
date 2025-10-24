import React from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, Chip } from '@mui/material'
import { School, AutoAwesome, Psychology, Group, EmojiEvents } from '@mui/icons-material'
import EnhancedNavigation from '../components/EnhancedNavigation'
import EnhancedFooter from '../components/EnhancedFooter'

const AboutPage: React.FC = () => {

  const values = [
    {
      icon: <School sx={{ fontSize: 32, color: '#10b981' }} />,
      title: 'Academic Excellence',
      description: 'We maintain the highest standards of education, fostering intellectual growth and critical thinking skills.',
      color: '#10b981'
    },
    {
      icon: <Psychology sx={{ fontSize: 32, color: '#0ea5e9' }} />,
      title: 'Character Development',
      description: 'Building strong moral character, leadership skills, and social responsibility in every student.',
      color: '#0ea5e9'
    },
    {
      icon: <Group sx={{ fontSize: 32, color: '#f59e0b' }} />,
      title: 'Community Engagement',
      description: 'Fostering strong partnerships with families and the community to support student success.',
      color: '#f59e0b'
    },
    {
      icon: <AutoAwesome sx={{ fontSize: 32, color: '#38bdf8' }} />,
      title: 'Innovation',
      description: 'Embracing modern teaching methods and technology to prepare students for the future.',
      color: '#38bdf8'
    }
  ]

  const milestones = [
    {
      year: '1985',
      title: 'School Founded',
      description: 'Wamagriso School was established with a vision to provide quality education to the community.',
      achievement: 'Foundation'
    },
    {
      year: '1995',
      title: 'First Graduation',
      description: 'Our first class of students graduated, marking a significant milestone in our journey.',
      achievement: 'Milestone'
    },
    {
      year: '2005',
      title: 'NPSE Excellence',
      description: 'Achieved consistent top performance in National Primary School Examinations.',
      achievement: 'Excellence'
    },
    {
      year: '2015',
      title: 'Modern Facilities',
      description: 'Completed major infrastructure upgrades including science labs and computer facilities.',
      achievement: 'Growth'
    },
    {
      year: '2020',
      title: 'Digital Transformation',
      description: 'Implemented comprehensive digital learning platforms and modern teaching methods.',
      achievement: 'Innovation'
    },
    {
      year: '2025',
      title: '40th Anniversary',
      description: 'Celebrating four decades of educational excellence and community impact.',
      achievement: 'Legacy'
    }
  ]

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <EnhancedNavigation />

      {/* Hero Section */}
      <Box sx={{ 
        pt: { xs: 12, md: 16 }, 
        pb: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1507537509458-b8312d35a233?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          zIndex: 0
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.85) 0%, rgba(51, 65, 85, 0.9) 100%)',
          zIndex: 1
        }
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            {/* Text Content - Full width and centered */}
            <Grid item xs={12}>
              <Box sx={{ color: 'white', textAlign: 'center', maxWidth: '800px', mx: 'auto' }}>
                <Typography
                  variant="h1"
                  sx={{
                    mb: 3,
                    fontWeight: 800,
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    letterSpacing: '-0.03em',
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
                    lineHeight: 1.1
                  }}
                >
                  About Wamagriso
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    mb: 4,
                    fontWeight: 400,
                    fontSize: { xs: '1.125rem', md: '1.375rem' },
                    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                    opacity: 0.9,
                    lineHeight: 1.4
                  }}
                >
                  Four decades of educational excellence, nurturing young minds and building strong foundations for lifelong success.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Chip
                    label="Est. 1985"
                    sx={{
                      bgcolor: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      px: 2,
                      py: 1
                    }}
                  />
                  <Chip
                    label="40+ Years"
                    sx={{
                      bgcolor: 'rgba(37, 99, 235, 0.3)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      px: 2,
                      py: 1
                    }}
                  />
                  <Chip
                    label="Excellence"
                    sx={{
                      bgcolor: 'rgba(16, 185, 129, 0.3)',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      px: 2,
                      py: 1
                    }}
                  />
                </Box>
              </Box>
            </Grid>

            
          </Grid>
        </Container>
      </Box>

      {/* Our Story Section */}
      <Box sx={{ py: { xs: 10, md: 16 }, bgcolor: '#ffffff' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                variant="h2"
                sx={{
                  color: '#0f172a',
                  mb: 4,
                  fontWeight: 700,
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  letterSpacing: '-0.03em',
                  fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  position: 'relative',
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    bottom: '-12px',
                    left: 0,
                    width: '80px',
                    height: '4px',
                    background: 'linear-gradient(90deg, #10b981 0%, #10b981 100%)',
                    borderRadius: '2px'
                  }
                }}
              >
                Our Story
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  mb: 4,
                  fontSize: '1.125rem',
                  fontWeight: 500,
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  lineHeight: 1.7
                }}
              >
                Founded in 1985, Wamagriso School began as a small community initiative with a big dream: to provide exceptional education that would transform lives and strengthen our community.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#64748b',
                  fontSize: '1rem',
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  lineHeight: 1.6
                }}
              >
                What started with just 25 students has grown into a respected educational institution serving hundreds of families. Our journey has been marked by continuous improvement, community support, and an unwavering commitment to academic excellence.
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box
                sx={{
                  position: 'relative',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-20px',
                    left: '-20px',
                    right: '20px',
                    bottom: '20px',
                    background: 'linear-gradient(135deg, #10b981 0%, #10b981 100%)',
                    borderRadius: '24px',
                    zIndex: -1
                  }
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: '400px',
                    borderRadius: '20px',
                    backgroundImage: 'url("https://images.unsplash.com/photo-1660798027105-5da8ad164e27?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    border: '4px solid white',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Mission & Vision Section */}
      <Box sx={{ py: { xs: 10, md: 16 }, bgcolor: '#f8fafc' }}>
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
              Mission & Vision
            </Typography>
          </Box>

          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '24px',
                  border: '1px solid rgba(37, 99, 235, 0.1)',
                  boxShadow: '0 8px 32px rgba(37, 99, 235, 0.1)',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0f9ff 100%)',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(37, 99, 235, 0.15)',
                  },
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <CardContent sx={{ p: 5 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      p: 2,
                      borderRadius: '16px',
                      bgcolor: '#10b981',
                      color: 'white',
                      mb: 3
                    }}
                  >
                    <AutoAwesome sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#0f172a',
                      mb: 3,
                      fontWeight: 600,
                      fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    Our Mission
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#475569',
                      lineHeight: 1.7,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '1.1rem'
                    }}
                  >
                    To provide exceptional primary education that nurtures academic excellence, character development, and leadership skills, preparing students to become confident, responsible, and successful global citizens.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '24px',
                  border: '1px solid rgba(16, 185, 129, 0.1)',
                  boxShadow: '0 8px 32px rgba(16, 185, 129, 0.1)',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)',
                  overflow: 'hidden',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(16, 185, 129, 0.15)',
                  },
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                <CardContent sx={{ p: 5 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      p: 2,
                      borderRadius: '16px',
                      bgcolor: '#10b981',
                      color: 'white',
                      mb: 3
                    }}
                  >
                    <EmojiEvents sx={{ fontSize: 32 }} />
                  </Box>
                  <Typography
                    variant="h4"
                    sx={{
                      color: '#0f172a',
                      mb: 3,
                      fontWeight: 600,
                      fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    Our Vision
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#475569',
                      lineHeight: 1.7,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '1.1rem'
                    }}
                  >
                    To be the leading primary school in Sierra Leone, recognized for academic excellence, innovative teaching methods, and producing well-rounded students who excel in secondary education and beyond.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Core Values Section */}
      <Box sx={{ py: { xs: 10, md: 16 }, bgcolor: '#ffffff' }}>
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
              Our Core Values
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} lg={3} key={index}>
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
                    },
                  }}
                >
                  <CardContent sx={{ p: 4, textAlign: 'center' }}>
                    <Box
                      sx={{
                        display: 'inline-flex',
                        p: 2,
                        borderRadius: '16px',
                        bgcolor: `${value.color}15`,
                        color: value.color,
                        mb: 3,
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        color: '#0f172a',
                        mb: 2,
                        fontWeight: 600,
                        fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                        lineHeight: 1.6,
                        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                        fontSize: '0.875rem'
                      }}
                    >
                      {value.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Timeline Section */}
      <Box sx={{ py: { xs: 12, md: 20 }, bgcolor: '#ffffff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 16 }}>
            <Typography
              variant="h2"
              sx={{
                color: '#1d1d1f',
                mb: 4,
                fontWeight: 600,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                letterSpacing: '-0.02em',
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif',
                lineHeight: 1.1
              }}
            >
              Our Journey
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#86868b',
                fontSize: '1.25rem',
                fontWeight: 400,
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                lineHeight: 1.4,
                maxWidth: '600px',
                mx: 'auto'
              }}
            >
              Four decades of innovation in education, marked by milestones that define our commitment to excellence.
            </Typography>
          </Box>

          <Box sx={{ position: 'relative' }}>
            {/* Apple-style Timeline */}
            <Box
              sx={{
                position: 'absolute',
                left: '50%',
                top: 0,
                bottom: 0,
                width: '1px',
                background: '#d2d2d7',
                transform: 'translateX(-50%)',
                display: { xs: 'none', lg: 'block' }
              }}
            />

            {milestones.map((milestone, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mb: { xs: 8, lg: 16 },
                  flexDirection: { xs: 'column', lg: index % 2 === 0 ? 'row' : 'row-reverse' }
                }}
              >
                {/* Content */}
                <Box
                  sx={{
                    flex: 1,
                    textAlign: { xs: 'center', lg: index % 2 === 0 ? 'right' : 'left' },
                    pr: { xs: 0, lg: index % 2 === 0 ? 12 : 0 },
                    pl: { xs: 0, lg: index % 2 === 0 ? 0 : 12 }
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: '450px',
                      mx: { xs: 'auto', lg: 0 },
                      ml: { xs: 'auto', lg: index % 2 === 0 ? 'auto' : 0 },
                      mr: { xs: 'auto', lg: index % 2 === 0 ? 0 : 'auto' }
                    }}
                  >
                    {/* Year with Color */}
                    <Typography
                      variant="h3"
                      sx={{
                        color: index % 2 === 0 ? '#007aff' : '#10b981',
                        mb: 2,
                        fontWeight: 700,
                        fontSize: { xs: '2.5rem', md: '3rem' },
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.1
                      }}
                    >
                      {milestone.year}
                    </Typography>

                    {/* Title */}
                    <Typography
                      variant="h5"
                      sx={{
                        color: '#1d1d1f',
                        mb: 3,
                        fontWeight: 600,
                        fontSize: { xs: '1.375rem', md: '1.625rem' },
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", sans-serif',
                        letterSpacing: '-0.01em',
                        lineHeight: 1.3
                      }}
                    >
                      {milestone.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body1"
                      sx={{
                        color: '#86868b',
                        lineHeight: 1.6,
                        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                        fontSize: '1.125rem',
                        fontWeight: 400
                      }}
                    >
                      {milestone.description}
                    </Typography>

                    {/* Achievement Badge with Color */}
                    <Box
                      sx={{
                        display: 'inline-block',
                        mt: 4,
                        px: 4,
                        py: 1.5,
                        borderRadius: '100px',
                        bgcolor: index % 2 === 0 ? 'rgba(0, 122, 255, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                        border: `1px solid ${index % 2 === 0 ? 'rgba(0, 122, 255, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`,
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          bgcolor: index % 2 === 0 ? 'rgba(0, 122, 255, 0.15)' : 'rgba(16, 185, 129, 0.15)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          color: index % 2 === 0 ? '#007aff' : '#10b981',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}
                      >
                        {milestone.achievement}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Timeline Dot with Color */}
                <Box
                  sx={{
                    display: { xs: 'none', lg: 'flex' },
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    bgcolor: index % 2 === 0 ? '#007aff' : '#10b981',
                    border: '4px solid #ffffff',
                    boxShadow: '0 0 0 2px #d2d2d7, 0 4px 12px rgba(0, 0, 0, 0.1)',
                    zIndex: 2,
                    flexShrink: 0,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.2)',
                      boxShadow: '0 0 0 2px #d2d2d7, 0 8px 20px rgba(0, 0, 0, 0.15)'
                    }
                  }}
                />

                {/* Mobile Spacer */}
                <Box sx={{ display: { xs: 'block', lg: 'none' }, height: '20px' }} />
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <EnhancedFooter />
      
      {/* Bottom accent line */}
      <Box sx={{ 
        textAlign: 'center', 
        py: 6,
        '&::before': {
          content: '""',
          display: 'inline-block',
          width: '100px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent 0%, #cbd5e1 50%, transparent 100%)',
          borderRadius: '1px'
        }
      }} />
    </Box>
  )
}

export default AboutPage

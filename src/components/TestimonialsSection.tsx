import React from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, Avatar } from '@mui/material'

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      name: 'Kadijah Yawa Joe',
      role: 'Student',
      grade: 'Class 6',
      content: 'Wamagriso has given me the foundation to excel academically. The teachers are supportive and the learning environment is amazing.',
      rating: 5,
      avatar: '👩‍🎓',
      achievement: 'NPSE Top Scorer 2025',
      color: '#10b981'
    },
    {
      name: 'Mr. & Mrs. Sesay',
      role: 'Parents',
      grade: 'Parents of Class 4 Student',
      content: 'We chose Wamagriso for its excellent academic record and caring environment. Our child has grown so much in confidence.',
      rating: 5,
      avatar: '👨‍👩‍👧‍👦',
      achievement: 'Satisfied Parents',
      color: '#10b981'
    },
    {
      name: 'Mohamed Kamara',
      role: 'Alumni',
      grade: 'Class of 2020',
      content: 'The foundation I received at Wamagriso prepared me perfectly for secondary school. The critical thinking skills continue to serve me well.',
      rating: 5,
      avatar: '👨‍🎓',
      achievement: 'Secondary School Success',
      color: '#8b5cf6'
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
            What Our Community Says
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
            Hear from our students, parents, and alumni about their experiences and the impact Wamagriso has had on their educational journey.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 3, md: 4 }}>
          {testimonials.map((testimonial, index) => (
            <Grid item xs={12} sm={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '20px',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Content */}
                  <Typography
                    variant="body1"
                    sx={{
                      color: '#374151',
                      mb: 4,
                      lineHeight: 1.7,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '0.95rem',
                      fontStyle: 'italic',
                      textAlign: 'center'
                    }}
                  >
                    "{testimonial.content}"
                  </Typography>

                  {/* Achievement */}
                  <Box
                    sx={{
                      display: 'inline-block',
                      px: 2,
                      py: 1,
                      borderRadius: '100px',
                      bgcolor: `${testimonial.color}15`,
                      color: testimonial.color,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      textAlign: 'center',
                      width: '100%',
                      mb: 3,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    }}
                  >
                    {testimonial.achievement}
                  </Box>

                  {/* Author Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Avatar
                      sx={{
                        width: 48,
                        height: 48,
                        fontSize: '1.5rem',
                        bgcolor: `${testimonial.color}15`,
                        color: testimonial.color,
                        border: `2px solid ${testimonial.color}30`,
                      }}
                    >
                      {testimonial.avatar}
                    </Avatar>
                    <Box>
                      <Typography
                        variant="subtitle2"
                        sx={{
                          color: '#0f172a',
                          fontWeight: 600,
                          fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                          letterSpacing: '-0.01em'
                        }}
                      >
                        {testimonial.name}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: '#64748b',
                          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                          fontSize: '0.75rem'
                        }}
                      >
                        {testimonial.role} • {testimonial.grade}
                      </Typography>
                    </Box>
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

export default TestimonialsSection

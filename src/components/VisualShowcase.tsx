import React from 'react'
import { Box, Container, Typography } from '@mui/material'

const VisualShowcase: React.FC = () => {
  const images = [
    {
      img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=600&h=400&fit=crop',
      title: 'Modern Classroom',
      category: 'Learning Spaces'
    },
    {
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
      title: 'Science Lab',
      category: 'STEM Education'
    },
    {
      img: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&h=400&fit=crop',
      title: 'Library',
      category: 'Resources'
    },
    {
      img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
      title: 'Student Life',
      category: 'Activities'
    },
    {
      img: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop',
      title: 'Computer Lab',
      category: 'Technology'
    },
    {
      img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&h=400&fit=crop',
      title: 'Outdoor Learning',
      category: 'Environment'
    }
  ]

  return (
    <Box sx={{ 
      py: { xs: 10, md: 16 }, 
      bgcolor: '#fefefe',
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
                            School Life
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#475569',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: '1.25rem',
              fontWeight: 500,
              fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              lineHeight: 1.6,
              opacity: 0.9
            }}
          >
                            Where learning meets inspiration in every corner of our school.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(3, 1fr)'
            },
            gap: { xs: 3, md: 4 },
          }}
        >
          {images.map((item, index) => (
            <Box
              key={index}
              sx={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '3/2',
                bgcolor: '#ffffff',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                '&:hover': {
                  transform: 'translateY(-8px) scale(1.02)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)',
                  '& img': {
                    transform: 'scale(1.08)',
                  },
                  '& .overlay': {
                    opacity: 1,
                  }
                },
              }}
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
              
              {/* Enhanced overlay on hover */}
              <Box
                className="overlay"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 4,
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.4), transparent)',
                  opacity: 0,
                  transition: 'opacity 0.4s ease',
                }}
              >
                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.9)',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    mb: 1,
                    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em'
                  }}
                >
                  {item.category}
                </Typography>
                <Typography
                  sx={{
                    color: '#ffffff',
                    fontSize: '1.375rem',
                    fontWeight: 600,
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    letterSpacing: '-0.01em',
                    textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {item.title}
                </Typography>
              </Box>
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

export default VisualShowcase

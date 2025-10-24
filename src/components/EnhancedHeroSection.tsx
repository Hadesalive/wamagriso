import React, { useState, useEffect } from 'react';
import { Box, Container, Typography, Button, Grid, Fade } from '@mui/material';
import { ArrowForward, PlayCircleOutline } from '@mui/icons-material';
import { motion } from 'framer-motion';

interface EnhancedHeroSectionProps {
  videoUrl?: string;
  images?: string[];
}

const EnhancedHeroSection: React.FC<EnhancedHeroSectionProps> = ({ 
  videoUrl = '/assets/school-video.mp4',
  images = [
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=80',
    'https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1600&q=80',
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80'
  ]
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      if (!showVideo) {
        setCurrentImageIndex((prev) => (prev + 1) % images.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length, showVideo]);



  return (
    <Box
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background Video/Image Layer */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 0,
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.85) 0%, rgba(255, 255, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 100%)',
            zIndex: 1,
          }
        }}
      >
        {showVideo && videoUrl ? (
          <video
            autoPlay
            muted
            loop
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
        ) : (
          <Box
            component={motion.div}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            sx={{
              width: '100%',
              height: '100%',
              backgroundImage: `url('${images[currentImageIndex]}')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transition: 'opacity 1.5s ease-in-out',
            }}
          />
        )}
      </Box>

      {/* Content Layer */}
      <Container 
        maxWidth="lg" 
        sx={{ 
          position: 'relative', 
          zIndex: 2,
          pt: { xs: 12, md: 8 },
          pb: { xs: 8, md: 6 }
        }}
      >
        <Grid container spacing={4} alignItems="center" justifyContent="center">
          <Grid item xs={12} md={8} sx={{ textAlign: 'center' }}>
            <Fade in={isVisible} timeout={1000}>
              <Box>


                {/* Main Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4rem', lg: '4.5rem' },
                      fontWeight: 700,
                      lineHeight: 1.1,
                      mb: 3,
                      fontFamily: '"Georgia", "Times New Roman", serif',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    <span style={{ color: '#1e293b' }}>Excellence in</span>
                    <br />
                    <span style={{ color: '#10b981' }}>Education</span>
                  </Typography>
                </motion.div>

                {/* Subtitle */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: { xs: '1.125rem', md: '1.375rem' },
                      color: '#475569',
                      mb: 4,
                      lineHeight: 1.6,
                      fontWeight: 400,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                      maxWidth: '600px',
                      mx: 'auto',
                    }}
                  >
                    For over two decades, Wamagriso School has been at the forefront of primary education in Sierra Leone. Our distinguished faculty, innovative curriculum, and commitment to academic excellence prepare students not just for secondary education, but for a lifetime of learning and leadership.
                  </Typography>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4, justifyContent: 'center' }}>
                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForward />}
                      sx={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: '#fff',
                        px: 4,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '8px',
                        textTransform: 'none',
                        boxShadow: '0 4px 20px rgba(37, 99, 235, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #059669 0%, #1e3a8a 100%)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(37, 99, 235, 0.4)',
                        },
                      }}
                    >
                      Discover Our Programs
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      startIcon={<PlayCircleOutline />}
                      onClick={() => setShowVideo(!showVideo)}
                      sx={{
                        borderColor: '#475569',
                        color: '#475569',
                        px: 4,
                        py: 1.5,
                        fontSize: '1rem',
                        fontWeight: 600,
                        borderRadius: '8px',
                        textTransform: 'none',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: '#059669',
                          backgroundColor: '#059669',
                          color: 'white',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(30, 64, 175, 0.2)',
                        },
                      }}
                    >
                      {showVideo ? 'View Gallery' : 'Watch Video Tour'}
                    </Button>
                  </Box>
                </motion.div>
              </Box>
            </Fade>
          </Grid>
        </Grid>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ 
            opacity: { delay: 1.5 },
            y: { duration: 2, repeat: Infinity }
          }}
          style={{
            position: 'absolute',
            bottom: 20,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <Box
            sx={{
              width: 30,
              height: 50,
              border: '2px solid rgba(26, 26, 26, 0.3)',
              borderRadius: 15,
              display: 'flex',
              justifyContent: 'center',
              pt: 1,
            }}
          >
            <Box
              sx={{
                width: 4,
                height: 10,
                bgcolor: 'rgba(26, 26, 26, 0.6)',
                borderRadius: 2,
                animation: 'scroll 2s infinite',
                '@keyframes scroll': {
                  '0%': { transform: 'translateY(0)', opacity: 1 },
                  '100%': { transform: 'translateY(20px)', opacity: 0 },
                },
              }}
            />
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default EnhancedHeroSection;
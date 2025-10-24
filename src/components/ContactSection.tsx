import React from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, TextField, Button } from '@mui/material'
import { LocationOn, Phone, Email, AccessTime, Send } from '@mui/icons-material'

const ContactSection: React.FC = () => {
  const contactInfo = [
    {
      icon: <LocationOn sx={{ fontSize: 32, color: '#10b981' }} />,
      title: 'Visit Us',
      details: '123 Education Street, Freetown, Sierra Leone',
      color: '#10b981'
    },
    {
      icon: <Phone sx={{ fontSize: 32, color: '#0ea5e9' }} />,
      title: 'Call Us',
      details: '+232 XX XXX XXXX',
      color: '#0ea5e9'
    },
    {
      icon: <Email sx={{ fontSize: 32, color: '#f59e0b' }} />,
      title: 'Email Us',
      details: 'info@wamagriso.edu.sl',
      color: '#f59e0b'
    },
    {
      icon: <AccessTime sx={{ fontSize: 32, color: '#38bdf8' }} />,
      title: 'Office Hours',
      details: 'Monday - Friday: 7:30 AM - 4:00 PM',
      color: '#38bdf8'
    }
  ]

  return (
    <Box sx={{ 
      py: { xs: 10, md: 16 }, 
      bgcolor: '#f1f5f9',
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
            Get In Touch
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
            Ready to start your child's educational journey? Contact us today to learn more about enrollment, programs, or to schedule a visit.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 4, md: 6 }}>
          {/* Contact Information */}
          <Grid item xs={12} lg={5}>
            <Box sx={{ mb: { xs: 4, lg: 0 } }}>
              <Typography
                variant="h4"
                sx={{
                  color: '#0f172a',
                  mb: 4,
                  fontWeight: 600,
                  fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                  letterSpacing: '-0.01em'
                }}
              >
                Contact Information
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  mb: 4,
                  lineHeight: 1.6,
                  fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                  fontSize: '1rem'
                }}
              >
                We're here to answer your questions and help you make the best decision for your child's education. Reach out to us through any of the channels below.
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {contactInfo.map((info, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 3,
                      p: 3,
                      borderRadius: '16px',
                      bgcolor: 'rgba(255, 255, 255, 0.8)',
                      border: '1px solid rgba(255, 255, 255, 0.8)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateX(8px)',
                        bgcolor: 'rgba(255, 255, 255, 0.95)',
                      }
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        borderRadius: '12px',
                        bgcolor: `${info.color}15`,
                        color: info.color,
                        flexShrink: 0,
                      }}
                    >
                      {info.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          color: '#0f172a',
                          mb: 1,
                          fontWeight: 600,
                          fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                        }}
                      >
                        {info.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#64748b',
                          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                          fontSize: '0.875rem'
                        }}
                      >
                        {info.details}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Contact Form */}
          <Grid item xs={12} lg={7}>
            <Card
              sx={{
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.8)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                overflow: 'hidden',
              }}
            >
              <CardContent sx={{ p: 5 }}>
                <Typography
                  variant="h4"
                  sx={{
                    color: '#0f172a',
                    mb: 4,
                    fontWeight: 600,
                    fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                    letterSpacing: '-0.01em'
                  }}
                >
                  Send Us a Message
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      variant="outlined"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      variant="outlined"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      variant="outlined"
                      type="email"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Subject"
                      variant="outlined"
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Message"
                      variant="outlined"
                      multiline
                      rows={4}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '12px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<Send />}
                      fullWidth
                      sx={{
                        bgcolor: '#10b981',
                        color: 'white',
                        py: 2,
                        borderRadius: '12px',
                        fontSize: '1rem',
                        fontWeight: 600,
                        boxShadow: '0 4px 20px rgba(37, 99, 235, 0.3)',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&:hover': {
                          bgcolor: '#0284c7',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 25px rgba(37, 99, 235, 0.4)',
                        },
                      }}
                    >
                      Send Message
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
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

export default ContactSection

import React from 'react'
import { Box, Container, Typography, Grid, Card, CardContent, Avatar, Chip, CircularProgress } from '@mui/material'
import { Star } from '@mui/icons-material'
import { useContent } from '../contexts/ContentContext'

const FacultySection: React.FC = () => {
  const { facultyContent, loading, error } = useContent();

  console.log('👥 FacultySection received:', { facultyContent, loading, error });

  // Use CMS data if available, otherwise fall back to hardcoded data
  const faculty = facultyContent?.members || [
    {
      name: 'Dr. Aminata Kamara',
      position: 'Principal & Head of School',
      department: 'Leadership',
      experience: '15+ Years',
      education: 'PhD in Education Leadership',
      expertise: ['School Management', 'Curriculum Development', 'Student Welfare'],
      avatar: '👩‍🏫',
      color: '#10b981'
    },
    {
      name: 'Mr. Ibrahim Sesay',
      position: 'Head of Mathematics',
      department: 'Mathematics',
      experience: '12+ Years',
      education: 'MSc in Mathematics Education',
      expertise: ['Advanced Mathematics', 'Problem Solving', 'STEM Education'],
      avatar: '👨‍🏫',
      color: '#ef4444'
    },
    {
      name: 'Ms. Fatima Conteh',
      position: 'Head of Science',
      department: 'Science',
      experience: '10+ Years',
      education: 'MSc in Chemistry',
      expertise: ['Laboratory Sciences', 'Practical Experiments', 'Scientific Method'],
      avatar: '👩‍🔬',
      color: '#10b981'
    },
    {
      name: 'Mr. Mohamed Turay',
      position: 'Head of Languages',
      department: 'Language Arts',
      experience: '8+ Years',
      education: 'MA in English Literature',
      expertise: ['Literature', 'Creative Writing', 'Communication Skills'],
      avatar: '👨‍💼',
      color: '#f59e0b'
    },
    {
      name: 'Ms. Aisha Bangura',
      position: 'Head of Arts',
      department: 'Creative Arts',
      experience: '6+ Years',
      education: 'BA in Fine Arts',
      expertise: ['Visual Arts', 'Music Education', 'Creative Expression'],
      avatar: '👩‍🎨',
      color: '#8b5cf6'
    },
    {
      name: 'Mr. Sorie Koroma',
      position: 'Head of Social Studies',
      department: 'Social Studies',
      experience: '9+ Years',
      education: 'MA in History',
      expertise: ['World History', 'Geography', 'Civic Education'],
      avatar: '👨‍🎓',
      color: '#06b6d4'
    }
  ]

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
            Meet Our Faculty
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
            Dedicated educators with extensive experience and passion for nurturing young minds through innovative teaching methods.
          </Typography>
        </Box>

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="error" variant="h6">
              {error}
            </Typography>
          </Box>
        )}

        {/* Faculty Grid */}
        {!loading && !error && (
          <Grid container spacing={{ xs: 3, md: 4 }}>
            {faculty.map((member: any, index: number) => (
            <Grid item xs={12} sm={6} lg={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.12)',
                    '& .faculty-avatar': {
                      transform: 'scale(1.05)',
                    }
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  {/* Avatar and Department */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
                    <Avatar
                      className="faculty-avatar"
                      sx={{
                        width: 64,
                        height: 64,
                        fontSize: '2rem',
                        bgcolor: `${member.color}15`,
                        color: member.color,
                        transition: 'all 0.3s ease',
                        border: `2px solid ${member.color}30`,
                      }}
                    >
                      {member.avatar}
                    </Avatar>
                    <Chip
                      label={member.department}
                      size="small"
                      sx={{
                        bgcolor: `${member.color}20`,
                        color: member.color,
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        height: '24px',
                      }}
                    />
                  </Box>

                  {/* Name and Position */}
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#0f172a',
                      mb: 1,
                      fontWeight: 700,
                      fontFamily: '"Poppins", "Inter", -apple-system, BlinkMacSystemFont, sans-serif',
                      letterSpacing: '-0.01em'
                    }}
                  >
                    {member.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: member.color,
                      mb: 2,
                      fontWeight: 600,
                      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                      fontSize: '0.875rem'
                    }}
                  >
                    {member.position}
                  </Typography>

                  {/* Experience and Education */}
                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Star sx={{ fontSize: 16, color: '#fbbf24' }} />
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#64748b',
                          fontWeight: 500,
                          fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                          fontSize: '0.875rem'
                        }}
                      >
                        {member.experience} Experience
                      </Typography>
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                        fontSize: '0.875rem'
                      }}
                    >
                      {member.education}
                    </Typography>
                  </Box>

                  {/* Expertise */}
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {member.expertise.map((skill: string, idx: number) => (
                      <Chip
                        key={idx}
                        label={skill}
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
        )}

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

export default FacultySection

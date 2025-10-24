import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,

  Card,
  CardMedia,
  Button,
} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
} from '@mui/lab';
import {
  School,
  Flag,
  Groups,
  EmojiEvents,
  AutoAwesome,
  ArrowForward,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';
import { schoolImages } from '../../config/imageUrls';

const OurStoryPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const milestones = [
    {
      year: '1974',
      title: 'Foundation',
      description: 'Wamagriso School was founded in Freetown with just 50 students and a vision to provide quality education.',
      icon: <School />,
    },
    {
      year: '2018',
      title: 'First WASSCE Success',
      description: 'Achieved 100% pass rate in WASSCE examinations, establishing our reputation for academic excellence.',
      icon: <EmojiEvents />,
    },
    {
      year: '2020',
      title: 'School Expansion',
      description: 'Moved to our current 15-acre school grounds in the hills of Freetown, with modern facilities and boarding houses.',
      icon: <Flag />,
    },
    {
      year: '2025',
      title: 'International Recognition',
      description: 'Received accreditation from international education bodies and partnerships with UK schools.',
      icon: <AutoAwesome />,
    },
    {
      year: '2015,',
      title: 'Digital Transformation',
      description: 'Launched e-learning platforms and computer labs, becoming a leader in educational technology in Sierra Leone.',
      icon: <Groups />,
    },
    {
      year: '2024',
      title: '50 Years of Excellence',
      description: 'Celebrating half a century of shaping Sierra Leone\'s future leaders with over 10,000 alumni worldwide.',
      icon: <EmojiEvents />,
    },
  ];

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.8)), url('${schoolImages.hero.campus}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="overline"
              sx={{
                color: '#34d399',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '1rem',
              }}
            >
              Est. 1974
            </Typography>
            <Typography
              variant="h1"
              sx={{
                color: 'white',
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 800,
                mb: 2,
              }}
            >
              Our Story
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                maxWidth: 800,
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              From humble beginnings to becoming Sierra Leone's premier educational institution,
              discover the journey that has shaped generations of leaders.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Introduction Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  color: '#0f172a',
                  mb: 3,
                }}
              >
                50 Years of Educational Excellence in Sierra Leone
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                Founded in 1974, just thirteen years after Sierra Leone's independence, 
                Wamagriso School emerged from a vision to provide world-class education 
                that honors our African heritage while preparing students for global opportunities.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  mb: 3,
                  lineHeight: 1.8,
                }}
              >
                Named after the Wamagriso organization, founded by Maria Wale, a prominent educator and advocate for youth development 
                in post-independence Sierra Leone, our school began with just two classrooms 
                and a handful of dedicated teachers who believed in the transformative power of education.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  mb: 4,
                  lineHeight: 1.8,
                }}
              >
                Today, we stand as a beacon of academic excellence, having educated ministers, 
                doctors, engineers, artists, and entrepreneurs who contribute to Sierra Leone's 
                development and represent our nation on the global stage.
              </Typography>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Box>
                  <Typography variant="h3" sx={{ color: '#10b981', fontWeight: 800 }}>
                    10,000+
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    Alumni Worldwide
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ color: '#10b981', fontWeight: 800 }}>
                    98%
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    University Placement
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h3" sx={{ color: '#f59e0b', fontWeight: 800 }}>
                    50
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    Years of Excellence
                  </Typography>
                </Box>
              </Box>
            </motion.div>
          </Grid>
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                }}
              >
                <CardMedia
                  component="img"
                  height="500"
                  image={schoolImages.africanEducation.students1}
                  alt="Wamagriso School History"
                />
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Timeline Section */}
      <Box
        ref={ref}
        sx={{
          py: 8,
          background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: '#0f172a',
                textAlign: 'center',
                mb: 6,
              }}
            >
              Our Journey Through Time
            </Typography>
          </motion.div>

          <Timeline position="alternate">
            {milestones.map((milestone, index) => (
              <TimelineItem key={index}>
                <TimelineOppositeContent
                  sx={{ m: 'auto 0' }}
                  variant="body2"
                  color="text.secondary"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Typography variant="h4" sx={{ fontWeight: 700, color: '#10b981' }}>
                      {milestone.year}
                    </Typography>
                  </motion.div>
                </TimelineOppositeContent>
                <TimelineSeparator>
                  <TimelineConnector />
                  <TimelineDot
                    sx={{
                      backgroundColor: '#10b981',
                      p: 2,
                    }}
                  >
                    {milestone.icon}
                  </TimelineDot>
                  <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent sx={{ py: '12px', px: 2 }}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Paper
                      elevation={0}
                      sx={{
                        p: 3,
                        borderRadius: 2,
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography variant="h6" component="span" sx={{ fontWeight: 700 }}>
                        {milestone.title}
                      </Typography>
                      <Typography sx={{ color: '#64748b', mt: 1 }}>
                        {milestone.description}
                      </Typography>
                    </Paper>
                  </motion.div>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </Container>
      </Box>

      {/* Values Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: '#0f172a',
            textAlign: 'center',
            mb: 6,
          }}
        >
          Our Heritage & Values
        </Typography>
        
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: '100%',
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                border: '1px solid #34d399',
              }}
            >
              <School sx={{ fontSize: 48, color: '#10b981', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                Academic Excellence
              </Typography>
              <Typography variant="body1" sx={{ color: '#475569' }}>
                Maintaining the highest standards of education with a curriculum that 
                balances Sierra Leonean values with international best practices.
              </Typography>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: '100%',
                borderRadius: 3,
                background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                border: '1px solid #10b981',
              }}
            >
              <Flag sx={{ fontSize: 48, color: '#10b981', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                National Pride
              </Typography>
              <Typography variant="body1" sx={{ color: '#475569' }}>
                Fostering deep appreciation for Sierra Leone's rich culture, history, 
                and traditions while preparing students for global citizenship.
              </Typography>
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                height: '100%',
                borderRadius: 3,
                background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
                border: '1px solid #f59e0b',
              }}
            >
              <Groups sx={{ fontSize: 48, color: '#f59e0b', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                Community Service
              </Typography>
              <Typography variant="body1" sx={{ color: '#475569' }}>
                Instilling a spirit of service and responsibility to contribute 
                to Sierra Leone's development and uplift our communities.
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(135deg, #059669 0%, #1e3a8a 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="h3"
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 3,
              }}
            >
              Be Part of Our Continuing Story
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 4,
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              Join the legacy of excellence and help write the next chapter 
              in Wamagriso School's remarkable journey.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  backgroundColor: 'white',
                  color: '#059669',
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    backgroundColor: '#f1f5f9',
                  },
                }}
              >
                Apply Now
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Visit School
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default OurStoryPage;
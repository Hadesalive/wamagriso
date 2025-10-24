import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  List,
  ListItem,

  ListItemText,
  LinearProgress,
  Chip,

  Alert,
} from '@mui/material';
import {
  Login,
  Assignment,
  Grade,
  CalendarMonth,
  MenuBook,
  Computer,
  Groups,
  EmojiEvents,
  School,
  Schedule,

  CloudDownload,
  Quiz,
  VideoLibrary,
  Forum,
  SportsEsports,
  LibraryBooks,
  Science,
  Calculate,
  Language,
  Palette,
  ArrowForward,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';
import { schoolImages } from '../../config/imageUrls';

const StudentPortalPage: React.FC = () => {
  // These will be replaced with actual system URLs
  const portalLinks = {
    login: '#student-login', // Replace with actual student portal login URL
    assignments: '#assignments-system',
    grades: '#grades-viewer',
    timetable: '#class-schedule',
    resources: '#learning-resources',
    library: '#digital-library',
    clubs: '#clubs-activities',
    exams: '#exam-portal',
    elearning: '#online-classes',
  };

  const dashboardCards = [
    {
      icon: <Assignment />,
      title: 'Assignments',
      count: '5 Due',
      description: 'View and submit assignments',
      link: portalLinks.assignments,
      color: '#10b981',
    },
    {
      icon: <Grade />,
      title: 'My Grades',
      count: 'View All',
      description: 'Check your academic performance',
      link: portalLinks.grades,
      color: '#10b981',
    },
    {
      icon: <Schedule />,
      title: 'Timetable',
      count: 'Today',
      description: 'View class schedule',
      link: portalLinks.timetable,
      color: '#f59e0b',
    },
    {
      icon: <MenuBook />,
      title: 'Resources',
      count: '20+ New',
      description: 'Learning materials and notes',
      link: portalLinks.resources,
      color: '#8b5cf6',
    },
    {
      icon: <Quiz />,
      title: 'Exams',
      count: 'Upcoming',
      description: 'Exam schedule and results',
      link: portalLinks.exams,
      color: '#ef4444',
    },
    {
      icon: <VideoLibrary />,
      title: 'E-Learning',
      count: 'Live',
      description: 'Online classes and tutorials',
      link: portalLinks.elearning,
      color: '#06b6d4',
    },
  ];

  const upcomingAssignments = [
    {
      subject: 'Mathematics',
      title: 'Calculus Problem Set 5',
      dueDate: 'Jan 22, 2025',
      status: 'pending',
      progress: 60,
    },
    {
      subject: 'Physics',
      title: 'Lab Report: Motion and Forces',
      dueDate: 'Jan 24, 2025',
      status: 'pending',
      progress: 30,
    },
    {
      subject: 'English',
      title: 'Essay: African Literature',
      dueDate: 'Jan 25, 2025',
      status: 'pending',
      progress: 80,
    },
    {
      subject: 'Chemistry',
      title: 'Organic Chemistry Worksheet',
      dueDate: 'Jan 26, 2025',
      status: 'pending',
      progress: 0,
    },
  ];

  const todaySchedule = [
    { time: '8:00 AM', subject: 'Mathematics', room: 'Room 201', teacher: 'Mr. Kamara' },
    { time: '9:00 AM', subject: 'Physics', room: 'Lab 1', teacher: 'Mrs. Sesay' },
    { time: '10:00 AM', subject: 'Break', room: '-', teacher: '-' },
    { time: '10:30 AM', subject: 'English Literature', room: 'Room 105', teacher: 'Ms. Koroma' },
    { time: '11:30 AM', subject: 'Chemistry', room: 'Lab 2', teacher: 'Dr. Bangura' },
    { time: '12:30 PM', subject: 'Lunch Break', room: '-', teacher: '-' },
    { time: '1:30 PM', subject: 'History', room: 'Room 303', teacher: 'Mr. Conteh' },
    { time: '2:30 PM', subject: 'Sports/Clubs', room: 'Various', teacher: '-' },
  ];

  const subjectResources = [
    { icon: <Calculate />, subject: 'Mathematics', count: 45, color: '#10b981' },
    { icon: <Science />, subject: 'Sciences', count: 38, color: '#10b981' },
    { icon: <Language />, subject: 'Languages', count: 32, color: '#8b5cf6' },
    { icon: <LibraryBooks />, subject: 'Humanities', count: 28, color: '#f59e0b' },
    { icon: <Computer />, subject: 'ICT', count: 25, color: '#06b6d4' },
    { icon: <Palette />, subject: 'Arts', count: 20, color: '#ef4444' },
  ];

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.9)), url('${schoolImages.academics.studying}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              sx={{
                color: 'white',
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 800,
                mb: 2,
              }}
            >
              Student Portal
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                maxWidth: 800,
                fontWeight: 400,
                mb: 4,
              }}
            >
              Your personalized learning hub. Access assignments, grades, resources, 
              and connect with your academic journey.
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<Login />}
              href={portalLinks.login}
              sx={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                px: 4,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: 600,
              }}
            >
              Login to Student Portal
            </Button>
          </motion.div>
        </Container>
      </Box>

      {/* Welcome Message */}
      <Container maxWidth="lg" sx={{ mt: -4, position: 'relative', zIndex: 10 }}>
        <Alert
          severity="success"
          sx={{
            borderRadius: 2,
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
          }}
        >
          <Typography variant="body1">
            <strong>Welcome back!</strong> You have 5 pending assignments and 2 upcoming exams. 
            Check your dashboard for details.
          </Typography>
        </Alert>
      </Container>

      {/* Dashboard Cards */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: 6,
            textAlign: 'center',
          }}
        >
          Student Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          {dashboardCards.map((card, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
              >
                <Card
                  component="a"
                  href={card.link}
                  sx={{
                    height: '100%',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                    '&:hover': {
                      boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: `${card.color}20`,
                          color: card.color,
                        }}
                      >
                        {card.icon}
                      </Box>
                      <Chip
                        label={card.count}
                        size="small"
                        sx={{
                          backgroundColor: card.color,
                          color: 'white',
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                      {card.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748b' }}>
                      {card.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Main Content Grid */}
      <Box sx={{ py: 8, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {/* Upcoming Assignments */}
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  <Assignment sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Upcoming Assignments
                </Typography>
                
                <List>
                  {upcomingAssignments.map((assignment, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        flexDirection: 'column',
                        alignItems: 'stretch',
                        py: 2,
                        borderBottom: index < upcomingAssignments.length - 1 ? '1px solid' : 'none',
                        borderColor: 'divider',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Box>
                          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                            {assignment.subject}
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#1e293b' }}>
                            {assignment.title}
                          </Typography>
                        </Box>
                        <Chip
                          label={assignment.dueDate}
                          size="small"
                          sx={{
                            backgroundColor: '#fef3c7',
                            color: '#92400e',
                          }}
                        />
                      </Box>
                      <Box sx={{ mt: 2 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            Progress
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {assignment.progress}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={assignment.progress}
                          sx={{
                            height: 6,
                            borderRadius: 3,
                            backgroundColor: '#e2e8f0',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: 
                                assignment.progress >= 80 ? '#10b981' :
                                assignment.progress >= 50 ? '#f59e0b' : '#ef4444',
                            },
                          }}
                        />
                      </Box>
                    </ListItem>
                  ))}
                </List>
                
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ArrowForward />}
                  sx={{ mt: 2 }}
                  href={portalLinks.assignments}
                >
                  View All Assignments
                </Button>
              </Paper>
            </Grid>

            {/* Today's Schedule */}
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: 3, height: '100%' }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 3 }}>
                  <CalendarMonth sx={{ mr: 1, verticalAlign: 'middle' }} />
                  Today's Schedule
                </Typography>
                
                <List dense>
                  {todaySchedule.map((class_, index) => (
                    <ListItem
                      key={index}
                      sx={{
                        py: 1.5,
                        borderLeft: '3px solid',
                        borderLeftColor: 
                          class_.subject === 'Break' || class_.subject === 'Lunch Break' 
                            ? '#10b981' : '#10b981',
                        mb: 1,
                        backgroundColor: 
                          class_.subject === 'Break' || class_.subject === 'Lunch Break'
                            ? '#f0fdf4' : 'transparent',
                        borderRadius: 1,
                      }}
                    >
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                              {class_.time}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              {class_.room}
                            </Typography>
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" sx={{ color: '#1e293b' }}>
                              {class_.subject}
                            </Typography>
                            {class_.teacher !== '-' && (
                              <Typography variant="caption" sx={{ color: '#64748b' }}>
                                {class_.teacher}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                    </ListItem>
                  ))}
                </List>
                
                <Button
                  variant="outlined"
                  fullWidth
                  endIcon={<ArrowForward />}
                  sx={{ mt: 2 }}
                  href={portalLinks.timetable}
                >
                  View Full Timetable
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Learning Resources */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 4 }}>
          Learning Resources
        </Typography>
        
        <Grid container spacing={3}>
          {subjectResources.map((resource, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: resource.color,
                      boxShadow: `0 10px 30px ${resource.color}20`,
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: `${resource.color}20`,
                      color: resource.color,
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    {resource.icon}
                  </Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                    {resource.subject}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#64748b' }}>
                    {resource.count} Resources
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<CloudDownload />}
            href={portalLinks.resources}
            sx={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            }}
          >
            Access All Resources
          </Button>
        </Box>
      </Container>

      {/* Quick Links Section */}
      <Box sx={{ py: 8, backgroundColor: '#f0fdf4' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                }}
              >
                <EmojiEvents sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Academic Excellence
                </Typography>
                <Typography variant="body2" sx={{ mb: 3, opacity: 0.95 }}>
                  Track your progress and achievements. View your academic records 
                  and performance analytics.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'white',
                    color: '#10b981',
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                    },
                  }}
                  href={portalLinks.grades}
                >
                  View Performance
                </Button>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: 'white',
                }}
              >
                <Groups sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Clubs & Activities
                </Typography>
                <Typography variant="body2" sx={{ mb: 3, opacity: 0.95 }}>
                  Join clubs, participate in activities, and connect with 
                  like-minded students.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'white',
                    color: '#8b5cf6',
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                    },
                  }}
                  href={portalLinks.clubs}
                >
                  Explore Clubs
                </Button>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                }}
              >
                <LibraryBooks sx={{ fontSize: 48, mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Digital Library
                </Typography>
                <Typography variant="body2" sx={{ mb: 3, opacity: 0.95 }}>
                  Access thousands of e-books, journals, and research materials 
                  for your studies.
                </Typography>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{
                    backgroundColor: 'white',
                    color: '#f59e0b',
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                    },
                  }}
                  href={portalLinks.library}
                >
                  Browse Library
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Student Support */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Paper
          elevation={0}
          sx={{
            p: 4,
            borderRadius: 3,
            backgroundColor: '#f8fafc',
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                Need Academic Support?
              </Typography>
              <Typography variant="body1" sx={{ color: '#64748b', mb: 3 }}>
                Our student support team and peer tutors are here to help you succeed. 
                Get assistance with assignments, exam preparation, and study strategies.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Chip
                  icon={<Forum />}
                  label="Peer Tutoring"
                  sx={{ backgroundColor: 'white' }}
                />
                <Chip
                  icon={<School />}
                  label="Academic Counseling"
                  sx={{ backgroundColor: 'white' }}
                />
                <Chip
                  icon={<SportsEsports />}
                  label="Study Groups"
                  sx={{ backgroundColor: 'white' }}
                />
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Button
                variant="contained"
                fullWidth
                size="large"
                sx={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  py: 2,
                }}
              >
                Get Support
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      <EnhancedFooter />
    </>
  );
};

export default StudentPortalPage;
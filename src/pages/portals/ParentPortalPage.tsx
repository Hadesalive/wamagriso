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
} from '@mui/material';
import {
  Login,
  Grade,
  CalendarMonth,
  Payment,
  Message,
  Assignment,
  Download,
  Help,
  AttachMoney,
  EventNote,
  Forum,
  DirectionsBus,
  Restaurant,
  Dashboard,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

const ParentPortalPage: React.FC = () => {
  // These will be replaced with actual system URLs
  const portalLinks = {
    login: '#parent-login', // Replace with actual parent portal login URL
    grades: '#grades-system',
    attendance: '#attendance-tracker',
    fees: '#payment-portal',
    communication: '#parent-teacher-messaging',
    calendar: '#school-calendar',
    resources: '#parent-resources',
    transport: '#bus-tracking',
    cafeteria: '#meal-booking',
    health: '#health-records',
  };

  const quickActions = [
    {
      icon: <Grade />,
      title: 'View Grades',
      description: 'Check your child\'s academic performance',
      link: portalLinks.grades,
      color: '#10b981',
    },
    {
      icon: <AttachMoney />,
      title: 'Pay Fees',
      description: 'Make payments and view fee statements',
      link: portalLinks.fees,
      color: '#10b981',
    },
    {
      icon: <CalendarMonth />,
      title: 'School Calendar',
      description: 'View events and important dates',
      link: portalLinks.calendar,
      color: '#f59e0b',
    },
    {
      icon: <Message />,
      title: 'Messages',
      description: 'Communicate with teachers and staff',
      link: portalLinks.communication,
      color: '#8b5cf6',
    },
    {
      icon: <Assignment />,
      title: 'Assignments',
      description: 'Track homework and projects',
      link: portalLinks.grades,
      color: '#ef4444',
    },
    {
      icon: <EventNote />,
      title: 'Attendance',
      description: 'Monitor attendance records',
      link: portalLinks.attendance,
      color: '#06b6d4',
    },
  ];

  const features = [
    {
      icon: <Dashboard />,
      title: 'Personalized Dashboard',
      description: 'View all your children\'s information at a glance',
      color: '#10b981',
    },
    {
      icon: <Grade />,
      title: 'Real-time Grade Updates',
      description: 'Track academic progress and exam results instantly',
      color: '#10b981',
    },
    {
      icon: <Payment />,
      title: 'Online Fee Payment',
      description: 'Secure payment gateway for all school fees',
      color: '#f59e0b',
    },
    {
      icon: <Forum />,
      title: 'Direct Teacher Communication',
      description: 'Message teachers and receive updates',
      color: '#8b5cf6',
    },
    {
      icon: <DirectionsBus />,
      title: 'Transport Tracking',
      description: 'Real-time bus location and notifications',
      color: '#06b6d4',
    },
    {
      icon: <Restaurant />,
      title: 'Cafeteria Management',
      description: 'Pre-order meals and check menu',
      color: '#ef4444',
    },
  ];

  const resources = [
    'Parent Handbook 2024-2025',
    'School Policies & Procedures',
    'Academic Calendar',
    'Exam Timetables',
    'Holiday Assignments',
    'Parent-Teacher Meeting Schedule',
    'Transportation Routes',
    'Uniform Guidelines',
    'Health & Safety Protocols',
    'Extra-Curricular Activities Guide',
  ];

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Box sx={{ textAlign: 'center', mb: 6 }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '3.5rem' },
                  fontWeight: 800,
                  color: '#0f172a',
                  mb: 3,
                  lineHeight: 1.2,
                }}
              >
                Parent Portal
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  color: '#64748b',
                  maxWidth: 600,
                  mx: 'auto',
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                Stay connected with your child's education journey. Access grades, 
                communicate with teachers, and manage school activities all in one place.
              </Typography>
            </Box>
            
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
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
                  textTransform: 'none',
                  borderRadius: 2,
                  boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
                  '&:hover': {
                    boxShadow: '0 8px 30px rgba(16, 185, 129, 0.4)',
                  },
                }}
              >
                Login to Parent Portal
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Quick Actions */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 700,
                color: '#0f172a',
                mb: 2,
              }}
            >
              Quick Actions
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                maxWidth: 600,
                mx: 'auto',
                fontWeight: 400,
              }}
            >
              Access all the tools you need to stay connected with your child's education
            </Typography>
          </Box>
        
          <Grid container spacing={4}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                >
                  <Card
                    component="a"
                    href={action.link}
                    sx={{
                      height: '100%',
                      textDecoration: 'none',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      '&:hover': {
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        borderColor: '#10b981',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: `${action.color}15`,
                          color: action.color,
                          mb: 3,
                        }}
                      >
                        {action.icon}
                      </Box>
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 600, 
                          mb: 1,
                          color: '#1e293b',
                          fontSize: '1.1rem',
                        }}
                      >
                        {action.title}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: '#64748b',
                          lineHeight: 1.6,
                        }}
                      >
                        {action.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Portal Features */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 700,
                color: '#0f172a',
                mb: 2,
              }}
            >
              Portal Features
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                maxWidth: 600,
                mx: 'auto',
                fontWeight: 400,
              }}
            >
              Everything you need to stay connected with your child's education
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Box
                    sx={{
                      p: 4,
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 3,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${feature.color}15`,
                        color: feature.color,
                        flexShrink: 0,
                      }}
                    >
                      {feature.icon}
                    </Box>
                    <Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 600,
                          color: '#1e293b',
                          mb: 1,
                          fontSize: '1.1rem',
                        }}
                      >
                        {feature.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Resources Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 700,
                color: '#0f172a',
                mb: 2,
              }}
            >
              Parent Resources
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                maxWidth: 600,
                mx: 'auto',
                fontWeight: 400,
              }}
            >
              Download important documents and resources
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {resources.map((resource, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    sx={{
                      p: 3,
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      height: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                        borderColor: '#10b981',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: '#10b98115',
                        color: '#10b981',
                        flexShrink: 0,
                      }}
                    >
                      <Download />
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="body1"
                        sx={{
                          fontWeight: 500,
                          color: '#1e293b',
                          fontSize: '0.95rem',
                        }}
                      >
                        {resource}
                      </Typography>
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Paper
              sx={{
                p: { xs: 4, md: 6 },
                borderRadius: 3,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                textAlign: 'center',
                color: 'white',
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                }}
              >
                Ready to Get Started?
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.95,
                  maxWidth: 600,
                  mx: 'auto',
                  fontWeight: 400,
                }}
              >
                Start your application today and take the first step towards an exceptional education
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                justifyContent: 'center', 
                flexWrap: 'wrap',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
              }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<Login />}
                  href={portalLinks.login}
                  sx={{
                    backgroundColor: 'white',
                    color: '#10b981',
                    px: { xs: 3, sm: 4 },
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '280px', sm: 'none' },
                    '&:hover': {
                      backgroundColor: '#f1f5f9',
                    },
                  }}
                >
                  Login to Portal
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Help />}
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: { xs: 3, sm: 4 },
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '280px', sm: 'none' },
                    '&:hover': {
                      borderColor: 'white',
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  Need Help?
                </Button>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default ParentPortalPage;
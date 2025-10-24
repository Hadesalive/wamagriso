import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,

  Button,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Divider,
} from '@mui/material';
import {
  Description,

  Assessment,
  Person,
  CheckCircle,
  Schedule,

  Phone,

  Download,
  ArrowForward,
  ArrowBack,

  EmojiEvents,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface StepInfo {
  id: number;
  title: string;
  description: string;
  icon: React.ReactElement;
  details: string[];
  duration: string;
  requirements: string[];
}

const ApplyPage: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps: StepInfo[] = [
    {
      id: 1,
      title: 'Submit Application',
      description: 'Complete and submit your online application form',
      icon: <Description />,
      details: [
        'Fill out the online application form completely',
        'Upload required documents (birth certificate, transcripts)',
        'Pay the non-refundable application fee of Le 50,000',
        'Submit before the March 31st deadline'
      ],
      duration: '30 minutes',
      requirements: ['Valid email address', 'Scanned documents', 'Payment method'],
    },
    {
      id: 2,
      title: 'Entrance Examination',
      description: 'Take the written entrance examination',
      icon: <Assessment />,
      details: [
        'Written examination in Mathematics, English, and Science',
        'Examination duration: 3 hours total',
        'Bring valid ID and examination materials',
        'Arrive 30 minutes before scheduled time'
      ],
      duration: '3 hours',
      requirements: ['Valid ID', 'Writing materials', 'Calculator (if allowed)'],
    },
    {
      id: 3,
      title: 'Personal Interview',
      description: 'Attend a personal interview with admissions committee',
      icon: <Person />,
      details: [
        '15-20 minute interview with admissions panel',
        'Discuss academic goals and interests',
        'Demonstrate communication skills',
        'Ask questions about the school'
      ],
      duration: '20 minutes',
      requirements: ['Formal attire', 'Confidence and preparation', 'Questions about the school'],
    },
    {
      id: 4,
      title: 'Admission Decision',
      description: 'Receive your admission decision and next steps',
      icon: <CheckCircle />,
      details: [
        'Admission decisions released on May 15th',
        'Successful candidates receive acceptance letter',
        'Complete enrollment process within 2 weeks',
        'Submit final documents and fees'
      ],
      duration: '2 weeks',
      requirements: ['Acceptance letter', 'Enrollment fee', 'Final documents'],
    },
  ];

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box sx={{ 
        py: { xs: 10, md: 16 }, 
        bgcolor: 'background.default',
        backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.6) 100%), url(https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>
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
                How to Apply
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
                Follow our step-by-step application process to join Wamagriso School. We're here to guide you through every step.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { 
                title: 'Application Fee', 
                value: 'Le 50,000', 
                icon: <Description />,
                description: 'Non-refundable application fee'
              },
              { 
                title: 'Processing Time', 
                value: '6-8 Weeks', 
                icon: <Schedule />,
                description: 'From application to decision'
              },
              { 
                title: 'Acceptance Rate', 
                value: '75%', 
                icon: <EmojiEvents />,
                description: 'Of qualified applicants'
              },
              { 
                title: 'Support Available', 
                value: '24/7', 
                icon: <Phone />,
                description: 'Admissions team assistance'
              },
            ].map((stat, index) => (
              <Grid item xs={12} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: 'center',
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      height: '100%',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        borderColor: '#10b981',
                      },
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
                        backgroundColor: '#10b98115',
                        color: '#10b981',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {stat.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 1,
                      }}
                    >
                      {stat.title}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 800,
                        color: '#10b981',
                        mb: 1,
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                      }}
                    >
                      {stat.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Application Process */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                fontWeight: 700,
                color: '#0f172a',
                mb: 2,
                textAlign: 'center',
              }}
            >
              Application Process
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Follow these four simple steps to complete your application
            </Typography>
          </Box>

          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            <Stepper activeStep={activeStep} orientation="vertical">
              {steps.map((step, index) => (
                <Step key={step.id}>
                  <StepLabel
                    StepIconComponent={() => (
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: activeStep >= index ? '#10b981' : '#e2e8f0',
                          color: activeStep >= index ? 'white' : '#64748b',
                          transition: 'all 0.3s ease',
                        }}
                      >
                        {step.icon}
                      </Box>
                    )}
                    sx={{
                      '& .MuiStepLabel-label': {
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: '#1e293b',
                      },
                    }}
                  >
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                        {step.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {step.description}
                      </Typography>
                    </Box>
                  </StepLabel>
                  <StepContent>
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Paper
                        sx={{
                          p: 4,
                          borderRadius: 3,
                          border: '1px solid #e2e8f0',
                          backgroundColor: 'white',
                          mb: 2,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                          <Chip
                            label={`Step ${step.id}`}
                            size="small"
                            sx={{
                              backgroundColor: '#10b98120',
                              color: '#10b981',
                              fontWeight: 600,
                            }}
                          />
                          <Chip
                            label={step.duration}
                            size="small"
                            sx={{
                              backgroundColor: '#f1f5f9',
                              color: '#64748b',
                              fontWeight: 500,
                            }}
                          />
                        </Box>

                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {step.description}
                        </Typography>

                        <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                          What you need to do:
                        </Typography>
                        <List dense>
                          {step.details.map((detail, idx) => (
                            <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                              <ListItemIcon sx={{ minWidth: 24 }}>
                                <ArrowForward sx={{ fontSize: 16, color: '#10b981' }} />
                              </ListItemIcon>
                              <ListItemText
                                primary={
                                  <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                    {detail}
                                  </Typography>
                                }
                              />
                            </ListItem>
                          ))}
                        </List>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                          Requirements:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {step.requirements.map((req, idx) => (
                            <Chip
                              key={idx}
                              label={req}
                              size="small"
                              sx={{
                                backgroundColor: '#f1f5f9',
                                color: '#64748b',
                                fontWeight: 500,
                              }}
                            />
                          ))}
                        </Box>
                      </Paper>
                    </motion.div>
                  </StepContent>
                </Step>
              ))}
            </Stepper>

            {activeStep === steps.length && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    border: '1px solid #e2e8f0',
                    backgroundColor: 'white',
                    textAlign: 'center',
                  }}
                >
                  <CheckCircle sx={{ fontSize: 64, color: '#10b981', mb: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 2 }}>
                    Application Process Complete!
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#64748b', mb: 3 }}>
                    You've reviewed all the steps in our application process. Ready to get started?
                  </Typography>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Description />}
                    onClick={handleReset}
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
                    Start Application
                  </Button>
                </Paper>
              </motion.div>
            )}

            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<ArrowBack />}
                sx={{
                  mr: 2,
                  color: '#10b981',
                  textTransform: 'none',
                  fontWeight: 600,
                }}
              >
                Back
              </Button>
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={<ArrowForward />}
                sx={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  px: 3,
                  py: 1,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 2,
                  '&:hover': {
                    boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
                  },
                }}
              >
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Important Dates */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 6 }}>
            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.75rem', md: '2.25rem' },
                fontWeight: 700,
                color: '#0f172a',
                mb: 2,
                textAlign: 'center',
              }}
            >
              Important Dates
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Mark these important dates on your calendar
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                date: 'March 31, 2024',
                title: 'Application Deadline',
                description: 'Last day to submit applications for 2024/2025 academic year',
                status: 'upcoming',
              },
              {
                date: 'April 15, 2024',
                title: 'Entrance Examination',
                description: 'Written examination for all applicants',
                status: 'upcoming',
              },
              {
                date: 'April 20-30, 2024',
                title: 'Interview Period',
                description: 'Personal interviews with admissions committee',
                status: 'upcoming',
              },
              {
                date: 'May 15, 2024',
                title: 'Results Release',
                description: 'Admission decisions announced to all applicants',
                status: 'upcoming',
              },
            ].map((date, index) => (
              <Grid item xs={12} md={6} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        borderColor: '#10b981',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Chip
                          label={date.status}
                          size="small"
                          sx={{
                            backgroundColor: '#10b98120',
                            color: '#10b981',
                            fontWeight: 600,
                            textTransform: 'capitalize',
                          }}
                        />
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: '#1e293b',
                          mb: 1,
                        }}
                      >
                        {date.title}
                      </Typography>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          color: '#10b981',
                          mb: 2,
                        }}
                      >
                        {date.date}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                        }}
                      >
                        {date.description}
                      </Typography>
                    </CardContent>
                  </Card>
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
                Ready to Apply?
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
                Start your application today and take the first step towards joining Wamagriso School.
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
                  startIcon={<Description />}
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
                  Start Application
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Download />}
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
                  Download Guide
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

export default ApplyPage;

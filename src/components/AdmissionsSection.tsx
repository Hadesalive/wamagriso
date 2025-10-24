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
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,

} from '@mui/material';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from '@mui/lab';
import {
  Description,
  Assignment,
  School,
  CalendarMonth,
  CheckCircle,
  Download,
  Phone,
  ExpandMore,
  Groups,
  ArrowForward,
  Info,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface AdmissionStep {
  label: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  timeline: string;
}

interface Requirement {
  category: string;
  items: string[];
}

interface FAQ {
  question: string;
  answer: string;
}

const AdmissionsSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [expandedFAQ, setExpandedFAQ] = useState<string | false>(false);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const admissionSteps: AdmissionStep[] = [
    {
      label: 'Online Application',
      description: 'Complete our comprehensive online application form',
      icon: <Description />,
      details: [
        'Fill out student information',
        'Parent/Guardian details',
        'Academic history',
        'Upload required documents',
      ],
      timeline: 'October - February',
    },
    {
      label: 'Submit Documents',
      description: 'Provide all necessary documentation for review',
      icon: <Assignment />,
      details: [
        'Birth certificate',
        'Previous academic records',
        'Medical records',
        'Recommendation letters (2)',
      ],
      timeline: 'Within 2 weeks of application',
    },
    {
      label: 'Entrance Assessment',
      description: 'Take our comprehensive entrance examination',
      icon: <School />,
      details: [
        'Mathematics assessment',
        'English language test',
        'Science aptitude',
        'Critical thinking evaluation',
      ],
      timeline: 'March - April',
    },
    {
      label: 'Interview',
      description: 'Meet with our admissions team',
      icon: <Groups />,
      details: [
        'Student interview',
        'Parent meeting',
                      'School tour',
        'Q&A session',
      ],
      timeline: 'April - May',
    },
    {
      label: 'Decision & Enrollment',
      description: 'Receive admission decision and complete enrollment',
      icon: <CheckCircle />,
      details: [
        'Admission notification',
        'Accept offer',
        'Pay enrollment fees',
        'Complete registration',
      ],
      timeline: 'May - June',
    },
  ];

  const requirements: Requirement[] = [
    {
      category: 'Academic Requirements',
      items: [
        'Minimum GPA of 3.0 or equivalent',
        'Completion of previous grade level',
        'Satisfactory entrance exam scores',
        'Strong recommendation letters',
      ],
    },
    {
      category: 'Age Requirements',
      items: [
        'Form 1: 11-13 years',
        'Form 2: 12-14 years',
        'Form 3: 13-15 years',
        'Form 4-6: 14-18 years',
      ],
    },
    {
      category: 'Documentation',
      items: [
        'Completed application form',
        'Official transcripts',
        'Birth certificate',
        'Passport photographs (4)',
        'Medical examination report',
      ],
    },
  ];

  const faqs: FAQ[] = [
    {
      question: 'What is the application deadline?',
      answer: 'Applications for the 2025/2026 academic year close on March 31, 2025. We encourage early applications as spaces are limited.',
    },
    {
      question: 'Is financial aid available?',
      answer: 'Yes, we offer merit-based scholarships and need-based financial aid. Applications for financial aid are reviewed after admission is offered.',
    },
    {
      question: 'What is the student-teacher ratio?',
      answer: 'We maintain a low student-teacher ratio of 15:1 to ensure personalized attention and quality education.',
    },
    {
      question: 'Do you offer boarding facilities?',
      answer: 'Yes, we have modern boarding facilities for both boys and girls with 24/7 supervision, meals, and study support.',
    },
    {
      question: 'What is the entrance exam format?',
      answer: 'The entrance exam is a 3-hour comprehensive assessment covering Mathematics, English, Sciences, and General Knowledge. Sample papers are available upon request.',
    },
  ];

  const tuitionInfo = {
    primary: {
      tuition: 'NLe 650,000',
      registration: 'NLe 40,000',
      books: 'NLe 60,000',
      uniform: 'NLe 35,000',
      total: 'NLe 785,000',
    },
    jss: {
      tuition: 'NLe 750,000',
      registration: 'NLe 45,000',
      books: 'NLe 70,000',
      uniform: 'NLe 40,000',
      total: 'NLe 905,000',
    },
    sss: {
      tuition: 'NLe 850,000',
      registration: 'NLe 50,000',
      books: 'NLe 75,000',
      uniform: 'NLe 45,000',
      total: 'NLe 1,020,000',
    },
  };

  const handleStepClick = (step: number) => {
    setActiveStep(step);
  };

  const handleFAQChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedFAQ(isExpanded ? panel : false);
  };

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(180deg, #ffffff 0%, #f0fdf4 100%)',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: '#10b981',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '0.875rem',
              }}
            >
              Admissions
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 800,
                color: '#0f172a',
                mt: 1,
                mb: 2,
              }}
            >
              Your Journey Starts Here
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
              Join our community of learners and leaders. Follow our simple 5-step admission process
            </Typography>
          </Box>
        </motion.div>

        {/* Admission Process Steps */}
        <Grid container spacing={4} sx={{ mb: 8 }}>
          <Grid item xs={12} md={8}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    color: '#1e293b',
                    mb: 4,
                  }}
                >
                  Admission Process
                </Typography>
                
                <Stepper activeStep={activeStep} orientation="vertical">
                  {admissionSteps.map((step, index) => (
                    <Step key={step.label}>
                      <StepLabel
                        onClick={() => handleStepClick(index)}
                        sx={{
                          cursor: 'pointer',
                          '& .MuiStepLabel-label': {
                            fontSize: '1.1rem',
                            fontWeight: activeStep === index ? 700 : 500,
                          },
                        }}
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
                      >
                        {step.label}
                      </StepLabel>
                      <StepContent>
                        <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
                          {step.description}
                        </Typography>
                        <List dense>
                          {step.details.map((detail, idx) => (
                            <ListItem key={idx} sx={{ pl: 0 }}>
                              <ListItemIcon sx={{ minWidth: 32 }}>
                                <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} />
                              </ListItemIcon>
                              <ListItemText
                                primary={detail}
                                primaryTypographyProps={{
                                  sx: { fontSize: '0.875rem', color: '#475569' }
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                        <Chip
                          icon={<CalendarMonth sx={{ fontSize: 16 }} />}
                          label={step.timeline}
                          size="small"
                          sx={{
                            mt: 2,
                            backgroundColor: '#dcfce7',
                            color: '#059669',
                            fontWeight: 600,
                          }}
                        />
                      </StepContent>
                    </Step>
                  ))}
                </Stepper>

                <Box sx={{ 
                  mt: 4, 
                  display: 'flex', 
                  gap: 2, 
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'stretch', sm: 'flex-start' },
                }}>
                  <Button
                    variant="contained"
                    endIcon={<ArrowForward />}
                    sx={{
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      textTransform: 'none',
                      fontWeight: 600,
                      px: 3,
                      width: { xs: '100%', sm: 'auto' },
                    }}
                  >
                    Start Application
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Download />}
                    sx={{
                      borderColor: '#10b981',
                      color: '#10b981',
                      textTransform: 'none',
                      fontWeight: 600,
                      width: { xs: '100%', sm: 'auto' },
                    }}
                  >
                    Download Guide
                  </Button>
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          {/* Important Dates Timeline */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #fef3c7 0%, #fed7aa 100%)',
                  border: '1px solid #fbbf24',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <CalendarMonth sx={{ fontSize: 28, color: '#f59e0b', mr: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700, color: '#92400e' }}>
                    Important Dates
                  </Typography>
                </Box>
                
                <Timeline position="right" sx={{ p: 0 }}>
                  <TimelineItem>
                    <TimelineOppositeContent sx={{ display: 'none' }} />
                    <TimelineSeparator>
                      <TimelineDot sx={{ backgroundColor: '#f59e0b' }} />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#92400e' }}>
                        Oct 1, 2024
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#92400e' }}>
                        Applications Open
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                  
                  <TimelineItem>
                    <TimelineOppositeContent sx={{ display: 'none' }} />
                    <TimelineSeparator>
                      <TimelineDot sx={{ backgroundColor: '#f59e0b' }} />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#92400e' }}>
                        Mar 31, 2025
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#92400e' }}>
                        Application Deadline
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                  
                  <TimelineItem>
                    <TimelineOppositeContent sx={{ display: 'none' }} />
                    <TimelineSeparator>
                      <TimelineDot sx={{ backgroundColor: '#f59e0b' }} />
                      <TimelineConnector />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#92400e' }}>
                        Apr 15-30, 2025
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#92400e' }}>
                        Entrance Exams
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                  
                  <TimelineItem>
                    <TimelineOppositeContent sx={{ display: 'none' }} />
                    <TimelineSeparator>
                      <TimelineDot sx={{ backgroundColor: '#f59e0b' }} />
                    </TimelineSeparator>
                    <TimelineContent>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#92400e' }}>
                        Jun 1, 2025
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#92400e' }}>
                        Final Decisions
                      </Typography>
                    </TimelineContent>
                  </TimelineItem>
                </Timeline>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 3,
                    backgroundColor: '#f59e0b',
                    color: 'white',
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: '#d97706',
                    },
                  }}
                >
                  Set Reminder
                </Button>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Requirements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1e293b',
              mb: 4,
            }}
          >
            Admission Requirements
          </Typography>
          
          <Grid container spacing={3} sx={{ mb: 8 }}>
            {requirements.map((req, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: '#10b981',
                      boxShadow: '0 10px 30px rgba(37, 99, 235, 0.1)',
                    },
                  }}
                >
                  <CardContent>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 2,
                      }}
                    >
                      {req.category}
                    </Typography>
                    <List dense>
                      {req.items.map((item, idx) => (
                        <ListItem key={idx} sx={{ pl: 0 }}>
                          <ListItemIcon sx={{ minWidth: 28 }}>
                            <CheckCircle sx={{ fontSize: 18, color: '#10b981' }} />
                          </ListItemIcon>
                          <ListItemText
                            primary={item}
                            primaryTypographyProps={{
                              sx: { fontSize: '0.875rem', color: '#475569' }
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Tuition & Fees */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1e293b',
              mb: 4,
            }}
          >
            Tuition & Fees (2025/2026)
          </Typography>
          
          <Grid container spacing={3} sx={{ mb: 8 }}>
            {/* Primary Card */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <School sx={{ fontSize: 32, color: '#10b981', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Primary
                  </Typography>
                </Box>
                <List>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Tuition" />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {tuitionInfo.primary.tuition}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Registration" />
                    <Typography variant="body1">
                      {tuitionInfo.primary.registration}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Books & Materials" />
                    <Typography variant="body1">
                      {tuitionInfo.primary.books}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Uniform" />
                    <Typography variant="body1">
                      {tuitionInfo.primary.uniform}
                    </Typography>
                  </ListItem>
                  <ListItem
                    sx={{
                      px: 0,
                      py: 2,
                      borderTop: '2px solid',
                      borderColor: 'divider',
                      mt: 2,
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Total Annual
                        </Typography>
                      }
                    />
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#10b981' }}>
                      {tuitionInfo.primary.total}
                    </Typography>
                  </ListItem>
                </List>
              </Paper>
            </Grid>

            {/* JSS Card */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <School sx={{ fontSize: 32, color: '#10b981', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    JSS (1-3)
                  </Typography>
                </Box>
                <List>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Tuition" />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {tuitionInfo.jss.tuition}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Registration" />
                    <Typography variant="body1">
                      {tuitionInfo.jss.registration}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Books & Materials" />
                    <Typography variant="body1">
                      {tuitionInfo.jss.books}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Uniform" />
                    <Typography variant="body1">
                      {tuitionInfo.jss.uniform}
                    </Typography>
                  </ListItem>
                  <ListItem
                    sx={{
                      px: 0,
                      py: 2,
                      borderTop: '2px solid',
                      borderColor: 'divider',
                      mt: 2,
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Total Annual
                        </Typography>
                      }
                    />
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#10b981' }}>
                      {tuitionInfo.jss.total}
                    </Typography>
                  </ListItem>
                </List>
              </Paper>
            </Grid>

            {/* SSS Card */}
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '2px solid',
                  borderColor: '#10b981',
                  background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <School sx={{ fontSize: 32, color: '#10b981', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    SSS (1-3)
                  </Typography>
                  <Chip
                    label="Popular"
                    size="small"
                    sx={{
                      ml: 2,
                      backgroundColor: '#10b981',
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                </Box>
                <List>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Tuition" />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                      {tuitionInfo.sss.tuition}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Registration" />
                    <Typography variant="body1">
                      {tuitionInfo.sss.registration}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Books & Materials" />
                    <Typography variant="body1">
                      {tuitionInfo.sss.books}
                    </Typography>
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText primary="Uniform" />
                    <Typography variant="body1">
                      {tuitionInfo.sss.uniform}
                    </Typography>
                  </ListItem>
                  <ListItem
                    sx={{
                      px: 0,
                      py: 2,
                      borderTop: '2px solid',
                      borderColor: '#10b981',
                      mt: 2,
                    }}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          Total Annual
                        </Typography>
                      }
                    />
                    <Typography variant="h5" sx={{ fontWeight: 700, color: '#10b981' }}>
                      {tuitionInfo.sss.total}
                    </Typography>
                  </ListItem>
                </List>
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Button
              variant="outlined"
              startIcon={<Info />}
              sx={{
                borderColor: '#10b981',
                color: '#10b981',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: 2,
              }}
            >
              Learn About Financial Aid Options
            </Button>
          </Box>
        </motion.div>

        {/* FAQs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: '#1e293b',
              mb: 4,
            }}
          >
            Frequently Asked Questions
          </Typography>
          
          <Box sx={{ mb: 8 }}>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                expanded={expandedFAQ === `panel${index}`}
                onChange={handleFAQChange(`panel${index}`)}
                elevation={0}
                sx={{
                  mb: 2,
                  borderRadius: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  '&:before': {
                    display: 'none',
                  },
                  '&.Mui-expanded': {
                    borderColor: '#10b981',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      my: 2,
                    },
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" sx={{ color: '#64748b', lineHeight: 1.7 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 6,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h4"
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 2,
              }}
            >
              Ready to Join Our Community?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 4,
                maxWidth: 600,
                mx: 'auto',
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
                endIcon={<ArrowForward />}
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
                startIcon={<Phone />}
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
                Contact Admissions
              </Button>
            </Box>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AdmissionsSection;
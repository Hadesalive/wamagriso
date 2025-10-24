import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,

  Button,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from '@mui/material';
import {
  School,
  Person,
  Description,
  CheckCircle,
  ExpandMore,
  Schedule,

  Phone,
  Email,


  Assessment,
  Language,
  Science,
  Calculate,
  History,
  Psychology,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Requirement {
  id: number;
  category: string;
  title: string;
  description: string;
  required: boolean;
  deadline?: string;
  documents?: string[];
}

interface GradeRequirement {
  grade: string;
  age: string;
  subjects: string[];
  description: string;
}

const RequirementsPage: React.FC = () => {
  const [expanded, setExpanded] = useState<string | false>('general');

  const requirements: Requirement[] = [
    {
      id: 1,
      category: 'General',
      title: 'Application Form',
      description: 'Complete online application form with all required information.',
      required: true,
      documents: ['Online Application Form', 'Student Information Sheet'],
    },
    {
      id: 2,
      category: 'General',
      title: 'Birth Certificate',
      description: 'Official birth certificate or passport copy.',
      required: true,
      documents: ['Birth Certificate', 'Passport Copy'],
    },
    {
      id: 3,
      category: 'Academic',
      title: 'Previous School Records',
      description: 'Official transcripts from previous school (last 2 years).',
      required: true,
      documents: ['Official Transcripts', 'Report Cards', 'Transfer Certificate'],
    },
    {
      id: 4,
      category: 'Academic',
      title: 'Entrance Examination',
      description: 'Written examination in Mathematics, English, and Science.',
      required: true,
      deadline: 'Before admission decision',
    },
    {
      id: 5,
      category: 'Academic',
      title: 'Interview',
      description: 'Personal interview with admissions committee.',
      required: true,
      deadline: 'After entrance examination',
    },
    {
      id: 6,
      category: 'Health',
      title: 'Medical Certificate',
      description: 'Health certificate from licensed physician.',
      required: true,
      documents: ['Medical Certificate', 'Immunization Records'],
    },
    {
      id: 7,
      category: 'Health',
      title: 'Immunization Records',
      description: 'Complete vaccination records as per health requirements.',
      required: true,
      documents: ['Vaccination Certificate', 'Health Passport'],
    },
    {
      id: 8,
      category: 'Supporting',
      title: 'Recommendation Letters',
      description: 'Two recommendation letters from previous teachers or school officials.',
      required: false,
      documents: ['Teacher Recommendation', 'Principal Recommendation'],
    },
    {
      id: 9,
      category: 'Supporting',
      title: 'Extracurricular Activities',
      description: 'Documentation of participation in sports, arts, or community service.',
      required: false,
      documents: ['Activity Certificates', 'Awards', 'Participation Records'],
    },
  ];

  const gradeRequirements: GradeRequirement[] = [
    {
      grade: 'Grade 7',
      age: '12-13 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies'],
      description: 'Entry level for secondary education with focus on foundational skills.',
    },
    {
      grade: 'Grade 8',
      age: '13-14 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'French'],
      description: 'Building on Grade 7 foundation with introduction of French language.',
    },
    {
      grade: 'Grade 9',
      age: '14-15 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'French', 'Computer Studies'],
      description: 'Preparing for WASSCE with comprehensive subject coverage.',
    },
    {
      grade: 'Grade 10',
      age: '15-16 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'French', 'Computer Studies', 'Electives'],
      description: 'WASSCE preparation with elective subject choices.',
    },
    {
      grade: 'Grade 11',
      age: '16-17 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'French', 'Computer Studies', 'Electives'],
      description: 'Advanced WASSCE preparation with specialized electives.',
    },
    {
      grade: 'Grade 12',
      age: '17-18 years',
      subjects: ['Mathematics', 'English', 'Science', 'Social Studies', 'French', 'Computer Studies', 'Electives'],
      description: 'Final year WASSCE preparation and university preparation.',
    },
  ];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'General': <Description />,
      'Academic': <School />,
      'Health': <Assessment />,
      'Supporting': <Person />,
    };
    return icons[category] || <Description />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'General': '#3b82f6',
      'Academic': '#10b981',
      'Health': '#ef4444',
      'Supporting': '#f59e0b',
    };
    return colors[category] || '#64748b';
  };

  const getSubjectIcon = (subject: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Mathematics': <Calculate />,
      'English': <Language />,
      'Science': <Science />,
      'Social Studies': <History />,
      'French': <Language />,
      'Computer Studies': <Assessment />,
      'Electives': <Psychology />,
    };
    return icons[subject] || <School />;
  };

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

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
                Admission Requirements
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
                Everything you need to know about applying to Wamagriso School. Review our requirements and prepare your application.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Quick Info Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { 
                title: 'Application Deadline', 
                value: 'March 31, 2024', 
                icon: <Schedule />,
                description: 'For 2024/2025 academic year'
              },
              { 
                title: 'Entrance Exam', 
                value: 'April 15, 2024', 
                icon: <Assessment />,
                description: 'Mathematics, English, Science'
              },
              { 
                title: 'Interview Period', 
                value: 'April 20-30, 2024', 
                icon: <Person />,
                description: 'Personal interviews scheduled'
              },
              { 
                title: 'Results Release', 
                value: 'May 15, 2024', 
                icon: <CheckCircle />,
                description: 'Admission decisions announced'
              },
            ].map((info, index) => (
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
                      {info.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 1,
                      }}
                    >
                      {info.title}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 800,
                        color: '#10b981',
                        mb: 1,
                      }}
                    >
                      {info.value}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                      }}
                    >
                      {info.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Requirements Section */}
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
              Application Requirements
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Complete checklist of documents and requirements for admission
            </Typography>
          </Box>

          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {['General', 'Academic', 'Health', 'Supporting'].map((category) => (
              <Accordion
                key={category}
                expanded={expanded === category.toLowerCase()}
                onChange={handleChange(category.toLowerCase())}
                sx={{
                  mb: 2,
                  borderRadius: 3,
                  border: '1px solid #e2e8f0',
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
                    backgroundColor: '#f8fafc',
                    borderRadius: 3,
                    '&.Mui-expanded': {
                      borderBottomLeftRadius: 0,
                      borderBottomRightRadius: 0,
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${getCategoryColor(category)}20`,
                        color: getCategoryColor(category),
                      }}
                    >
                      {getCategoryIcon(category)}
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                        {category} Requirements
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {requirements.filter(req => req.category === category).length} items
                      </Typography>
                    </Box>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  {requirements
                    .filter(req => req.category === category)
                    .map((requirement, index) => (
                      <Box key={requirement.id}>
                        <Box sx={{ p: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                            <Chip
                              label={requirement.required ? 'Required' : 'Optional'}
                              size="small"
                              sx={{
                                backgroundColor: requirement.required ? '#ef444420' : '#f59e0b20',
                                color: requirement.required ? '#ef4444' : '#f59e0b',
                                fontWeight: 600,
                              }}
                            />
                            {requirement.deadline && (
                              <Typography variant="caption" sx={{ color: '#64748b' }}>
                                Deadline: {requirement.deadline}
                              </Typography>
                            )}
                          </Box>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                              mb: 1,
                            }}
                          >
                            {requirement.title}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#64748b',
                              lineHeight: 1.6,
                              mb: 2,
                            }}
                          >
                            {requirement.description}
                          </Typography>
                          {requirement.documents && (
                            <Box>
                              <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                                Required Documents:
                              </Typography>
                              <List dense>
                                {requirement.documents.map((doc, idx) => (
                                  <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                                    <ListItemIcon sx={{ minWidth: 24 }}>
                                      <Description sx={{ fontSize: 16, color: '#10b981' }} />
                                    </ListItemIcon>
                                    <ListItemText
                                      primary={
                                        <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                          {doc}
                                        </Typography>
                                      }
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          )}
                        </Box>
                        {index < requirements.filter(req => req.category === category).length - 1 && (
                          <Divider />
                        )}
                      </Box>
                    ))}
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Grade Requirements Section */}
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
              Grade-Level Requirements
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Specific requirements and subject offerings for each grade level
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {gradeRequirements.map((grade, index) => (
              <Grid item xs={12} md={6} key={grade.grade}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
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
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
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
                          }}
                        >
                          <School />
                        </Box>
                        <Box>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                            }}
                          >
                            {grade.grade}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#64748b',
                            }}
                          >
                            Age: {grade.age}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                          mb: 3,
                        }}
                      >
                        {grade.description}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Core Subjects:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {grade.subjects.map((subject, idx) => (
                          <Chip
                            key={idx}
                            icon={getSubjectIcon(subject)}
                            label={subject}
                            size="small"
                            sx={{
                              backgroundColor: '#f1f5f9',
                              color: '#64748b',
                              fontWeight: 500,
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Contact Section */}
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
                Need Help with Your Application?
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
                Our admissions team is here to guide you through the application process. Contact us for personalized assistance.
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
                  startIcon={<Phone />}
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
                  Call: +232 76 123 456
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Email />}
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
                  Email: admissions@wamagriso.edu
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

export default RequirementsPage;

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Tabs,
  Tab,
  Chip,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  School,
  Science,
  Calculate,
  Language,
  Palette,
  Computer,
  Public,
  ExpandMore,
  CheckCircle,
  EmojiEvents,
  MenuBook,
  Groups,

  ArrowForward,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';
import { schoolImages } from '../../config/imageUrls';

interface Program {
  id: string;
  level: string;
  grades: string;
  age: string;
  description: string;
  subjects: string[];
  features: string[];
  image: string;
}

const ProgramsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [expandedPanel, setExpandedPanel] = useState<string | false>(false);

  const programs: Program[] = [
    {
      id: 'junior',
      level: 'Junior Secondary',
      grades: 'JSS 1-3 (Forms 1-3)',
      age: '11-14 years',
      description: 'Foundation years focusing on core academic skills, character development, and discovering individual talents.',
      subjects: [
        'Mathematics',
        'English Language',
        'Integrated Science',
        'Social Studies',
        'French Language',
        'Information Technology',
        'Physical Education',
        'Creative Arts',
        'Religious Studies',
        'Sierra Leonean History',
      ],
      features: [
        'Small class sizes (max 25 students)',
        'Personalized learning support',
        'Career guidance introduction',
        'Leadership development programs',
        'Cultural appreciation activities',
      ],
      image: schoolImages.africanEducation.classroom,
    },
    {
      id: 'senior',
      level: 'Senior Secondary',
      grades: 'SSS 1-3 (Forms 4-6)',
      age: '14-18 years',
      description: 'Advanced preparation for WASSCE examinations with specialized tracks in Sciences, Arts, and Commerce.',
      subjects: [
        'Core: Mathematics, English, Civic Education',
        'Science Track: Physics, Chemistry, Biology',
        'Arts Track: Literature, History, Geography',
        'Commerce Track: Economics, Accounting, Business',
        'Electives: Computer Science, Agriculture, Technical Drawing',
      ],
      features: [
        'WASSCE preparation intensive',
        'University counseling services',
        'Internship opportunities',
        'Research project requirements',
        'International exchange programs',
      ],
      image: schoolImages.academics.science,
    },
    {
      id: 'special',
      level: 'Special Programs',
      grades: 'All Levels',
      age: 'Various',
      description: 'Enrichment programs designed to nurture exceptional talents and provide additional support.',
      subjects: [
        'Advanced Placement (AP) Courses',
        'STEM Excellence Program',
        'Arts & Music Conservatory',
        'Sports Academy',
        'Debate & Public Speaking',
        'Entrepreneurship Club',
        'Environmental Science',
        'Robotics & AI',
      ],
      features: [
        'After-school enrichment',
        'Weekend workshops',
        'Holiday boot camps',
        'Competition preparation',
        'Mentorship programs',
      ],
      image: schoolImages.academics.computer,
    },
  ];

  const departments = [
    {
      name: 'Sciences',
      icon: <Science />,
      subjects: ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
      color: '#10b981',
    },
    {
      name: 'Mathematics',
      icon: <Calculate />,
      subjects: ['Pure Mathematics', 'Further Mathematics', 'Statistics'],
      color: '#10b981',
    },
    {
      name: 'Languages',
      icon: <Language />,
      subjects: ['English', 'French', 'Literature', 'Local Languages'],
      color: '#8b5cf6',
    },
    {
      name: 'Humanities',
      icon: <Public />,
      subjects: ['History', 'Geography', 'Government', 'Economics'],
      color: '#f59e0b',
    },
    {
      name: 'Arts',
      icon: <Palette />,
      subjects: ['Visual Arts', 'Music', 'Drama', 'Dance'],
      color: '#ef4444',
    },
    {
      name: 'Technology',
      icon: <Computer />,
      subjects: ['Computer Science', 'ICT', 'Digital Media', 'Robotics'],
      color: '#06b6d4',
    },
  ];

  const handlePanelChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedPanel(isExpanded ? panel : false);
  };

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
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(30, 41, 59, 0.8)), url('${schoolImages.academics.library}')`,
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
              variant="overline"
              sx={{
                color: '#34d399',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '1rem',
              }}
            >
              Academic Excellence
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
              Our Programs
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
              Comprehensive curriculum aligned with Sierra Leone's educational standards 
              and international best practices, preparing students for global opportunities.
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ py: 4, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#10b981', fontWeight: 800 }}>
                  98%
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  WASSCE Pass Rate
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#10b981', fontWeight: 800 }}>
                  15:1
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Student-Teacher Ratio
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#f59e0b', fontWeight: 800 }}>
                  30+
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  Subjects Offered
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={6} md={3}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#8b5cf6', fontWeight: 800 }}>
                  12
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748b' }}>
                  AP Courses
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Programs Tabs */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            variant="scrollable"
            scrollButtons="auto"
          >
            {programs.map((program, index) => (
              <Tab key={program.id} label={program.level} />
            ))}
          </Tabs>
        </Box>

        {/* Program Content */}
        {programs.map((program, index) => (
          <Box
            key={program.id}
            hidden={activeTab !== index}
            sx={{ animation: 'fadeIn 0.5s' }}
          >
            <Grid container spacing={6}>
              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 700, mb: 2 }}>
                    {program.level}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                    <Chip
                      icon={<School />}
                      label={program.grades}
                      color="primary"
                    />
                    <Chip
                      icon={<Groups />}
                      label={program.age}
                      color="secondary"
                    />
                  </Box>
                  <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8 }}>
                    {program.description}
                  </Typography>

                  <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
                    Key Features
                  </Typography>
                  <List>
                    {program.features.map((feature, idx) => (
                      <ListItem key={idx} sx={{ px: 0 }}>
                        <ListItemIcon>
                          <CheckCircle sx={{ color: '#10b981' }} />
                        </ListItemIcon>
                        <ListItemText primary={feature} />
                      </ListItem>
                    ))}
                  </List>

                  <Box sx={{ mt: 4 }}>
                    <Button
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForward />}
                      sx={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        mr: 2,
                      }}
                    >
                      Apply Now
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                    >
                      Download Curriculum
                    </Button>
                  </Box>
                </motion.div>
              </Grid>

              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      borderRadius: 3,
                      overflow: 'hidden',
                      mb: 4,
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="300"
                      image={program.image}
                      alt={program.level}
                    />
                  </Card>

                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      backgroundColor: '#f8fafc',
                    }}
                  >
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                      <MenuBook sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Subjects Offered
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {program.subjects.map((subject, idx) => (
                        <Chip
                          key={idx}
                          label={subject}
                          size="small"
                          sx={{
                            backgroundColor: 'white',
                            border: '1px solid',
                            borderColor: 'divider',
                          }}
                        />
                      ))}
                    </Box>
                  </Paper>
                </motion.div>
              </Grid>
            </Grid>
          </Box>
        ))}
      </Container>

      {/* Academic Departments */}
      <Box sx={{ py: 8, backgroundColor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              textAlign: 'center',
              mb: 6,
            }}
          >
            Academic Departments
          </Typography>

          <Grid container spacing={3}>
            {departments.map((dept, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 2,
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                      },
                    }}
                  >
                    <CardContent>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: `${dept.color}20`,
                          color: dept.color,
                          mb: 2,
                        }}
                      >
                        {dept.icon}
                      </Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                        {dept.name}
                      </Typography>
                      <List dense>
                        {dept.subjects.map((subject, idx) => (
                          <ListItem key={idx} sx={{ px: 0, py: 0.5 }}>
                            <ListItemText
                              primary={subject}
                              primaryTypographyProps={{
                                sx: { fontSize: '0.875rem', color: '#64748b' }
                              }}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* WASSCE Preparation */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 3 }}>
              WASSCE Excellence Program
            </Typography>
            <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
              Our comprehensive WASSCE preparation program has consistently achieved 
              outstanding results, with 98% pass rate and over 75% of students 
              earning distinctions in core subjects.
            </Typography>
            
            <Accordion
              expanded={expandedPanel === 'panel1'}
              onChange={handlePanelChange('panel1')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography sx={{ fontWeight: 600 }}>
                  Intensive Revision Classes
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: '#64748b' }}>
                  Daily after-school revision sessions, weekend tutorials, and 
                  holiday boot camps led by experienced WASSCE examiners.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedPanel === 'panel2'}
              onChange={handlePanelChange('panel2')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography sx={{ fontWeight: 600 }}>
                  Mock Examinations
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: '#64748b' }}>
                  Monthly mock exams simulating actual WASSCE conditions with 
                  detailed feedback and performance tracking.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedPanel === 'panel3'}
              onChange={handlePanelChange('panel3')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography sx={{ fontWeight: 600 }}>
                  Past Questions Practice
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: '#64748b' }}>
                  Comprehensive database of past WASSCE questions with solutions 
                  and examiner's reports for strategic preparation.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion
              expanded={expandedPanel === 'panel4'}
              onChange={handlePanelChange('panel4')}
            >
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography sx={{ fontWeight: 600 }}>
                  One-on-One Mentoring
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: '#64748b' }}>
                  Personal academic advisors for every SSS3 student providing 
                  customized study plans and continuous support.
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={schoolImages.academics.studying}
              alt="WASSCE Preparation"
              sx={{
                width: '100%',
                borderRadius: 3,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              }}
            />
            <Paper
              elevation={0}
              sx={{
                p: 3,
                mt: 3,
                borderRadius: 2,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                color: 'white',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <EmojiEvents sx={{ fontSize: 32, mr: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  2024 WASSCE Results
                </Typography>
              </Box>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    98%
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    Overall Pass Rate
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    85%
                  </Typography>
                  <Typography variant="body2" sx={{ opacity: 0.9 }}>
                    University Admission
                  </Typography>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <EnhancedFooter />
    </>
  );
};

export default ProgramsPage;
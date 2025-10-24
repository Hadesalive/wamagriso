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
  Science,
  Language,
  Calculate,
  History,
  Computer,
  EmojiEvents,

  Person,
  CheckCircle,
  ExpandMore,
  TrendingUp,

  Assessment,

  Business,
  Palette,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Subject {
  id: number;
  name: string;
  category: string;
  description: string;
  hours: number;
  objectives: string[];
  icon: React.ReactElement;
  wassce: boolean;
}

interface Stream {
  name: string;
  description: string;
  subjects: string[];
  careerPaths: string[];
  color: string;
}

const SeniorSecondaryPage: React.FC = () => {
  const [expanded, setExpanded] = useState<string | false>('core');

  const subjects: Subject[] = [
    {
      id: 1,
      name: 'Mathematics',
      category: 'Core',
      description: 'Advanced mathematics including calculus, statistics, and problem-solving.',
      hours: 6,
      objectives: [
        'Master advanced algebraic concepts and calculus',
        'Develop statistical analysis skills',
        'Apply mathematical modeling to real problems',
        'Prepare for university-level mathematics'
      ],
      icon: <Calculate />,
      wassce: true,
    },
    {
      id: 2,
      name: 'English Language',
      category: 'Core',
      description: 'Advanced language skills, literature analysis, and communication.',
      hours: 5,
      objectives: [
        'Analyze and interpret literature',
        'Develop advanced writing and research skills',
        'Master public speaking and presentation',
        'Prepare for academic writing at university'
      ],
      icon: <Language />,
      wassce: true,
    },
    {
      id: 3,
      name: 'Physics',
      category: 'Science',
      description: 'Advanced physics concepts including mechanics, electricity, and modern physics.',
      hours: 5,
      objectives: [
        'Understand fundamental physics principles',
        'Develop laboratory and experimental skills',
        'Apply physics to engineering and technology',
        'Prepare for science and engineering programs'
      ],
      icon: <Science />,
      wassce: true,
    },
    {
      id: 4,
      name: 'Chemistry',
      category: 'Science',
      description: 'Advanced chemistry including organic, inorganic, and physical chemistry.',
      hours: 5,
      objectives: [
        'Master chemical reactions and equations',
        'Understand atomic structure and bonding',
        'Develop laboratory safety and techniques',
        'Prepare for chemistry and related fields'
      ],
      icon: <Science />,
      wassce: true,
    },
    {
      id: 5,
      name: 'Biology',
      category: 'Science',
      description: 'Advanced biology including cell biology, genetics, and ecology.',
      hours: 5,
      objectives: [
        'Understand living systems and processes',
        'Study genetics and evolution',
        'Develop scientific research skills',
        'Prepare for medical and biological sciences'
      ],
      icon: <Science />,
      wassce: true,
    },
    {
      id: 6,
      name: 'History',
      category: 'Humanities',
      description: 'World history with focus on African and Sierra Leonean history.',
      hours: 4,
      objectives: [
        'Understand historical events and their impact',
        'Develop critical analysis of historical sources',
        'Learn about Sierra Leone and African history',
        'Prepare for humanities and social sciences'
      ],
      icon: <History />,
      wassce: true,
    },
    {
      id: 7,
      name: 'Geography',
      category: 'Humanities',
      description: 'Physical and human geography with environmental studies.',
      hours: 4,
      objectives: [
        'Understand physical and human geography',
        'Study environmental issues and sustainability',
        'Develop map reading and analysis skills',
        'Prepare for geography and environmental studies'
      ],
      icon: <History />,
      wassce: true,
    },
    {
      id: 8,
      name: 'French',
      category: 'Language',
      description: 'Advanced French language and Francophone culture.',
      hours: 3,
      objectives: [
        'Achieve fluency in French communication',
        'Study French literature and culture',
        'Prepare for international opportunities',
        'Develop translation and interpretation skills'
      ],
      icon: <Language />,
      wassce: true,
    },
    {
      id: 9,
      name: 'Computer Science',
      category: 'Technology',
      description: 'Programming, computer systems, and digital technology.',
      hours: 4,
      objectives: [
        'Learn programming languages and concepts',
        'Understand computer systems and networks',
        'Develop software development skills',
        'Prepare for computer science and IT careers'
      ],
      icon: <Computer />,
      wassce: true,
    },
    {
      id: 10,
      name: 'Economics',
      category: 'Social Science',
      description: 'Economic principles, microeconomics, and macroeconomics.',
      hours: 4,
      objectives: [
        'Understand economic systems and principles',
        'Study market forces and government policies',
        'Develop analytical and critical thinking',
        'Prepare for economics and business studies'
      ],
      icon: <Business />,
      wassce: true,
    },
    {
      id: 11,
      name: 'Literature in English',
      category: 'Arts',
      description: 'Advanced literature analysis and creative writing.',
      hours: 4,
      objectives: [
        'Analyze literary works and themes',
        'Develop creative writing skills',
        'Study different literary genres and periods',
        'Prepare for literature and creative arts'
      ],
      icon: <Palette />,
      wassce: true,
    },
    {
      id: 12,
      name: 'Government',
      category: 'Social Science',
      description: 'Political systems, governance, and civic education.',
      hours: 4,
      objectives: [
        'Understand political systems and governance',
        'Study democracy and human rights',
        'Develop civic awareness and participation',
        'Prepare for political science and law'
      ],
      icon: <Person />,
      wassce: true,
    },
  ];

  const streams: Stream[] = [
    {
      name: 'Science Stream',
      description: 'Focus on mathematics and natural sciences for STEM careers.',
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'French'],
      careerPaths: ['Medicine', 'Engineering', 'Research', 'Technology', 'Environmental Science'],
      color: '#3b82f6',
    },
    {
      name: 'Arts Stream',
      description: 'Focus on humanities, languages, and social sciences.',
      subjects: ['English', 'Literature', 'History', 'Geography', 'French', 'Government'],
      careerPaths: ['Law', 'Journalism', 'Education', 'International Relations', 'Public Administration'],
      color: '#8b5cf6',
    },
    {
      name: 'Business Stream',
      description: 'Focus on economics, business studies, and commercial subjects.',
      subjects: ['Mathematics', 'Economics', 'Government', 'English', 'French', 'Computer Science'],
      careerPaths: ['Business Administration', 'Finance', 'Marketing', 'Entrepreneurship', 'Banking'],
      color: '#10b981',
    },
    {
      name: 'Technology Stream',
      description: 'Focus on computer science, mathematics, and technology.',
      subjects: ['Mathematics', 'Computer Science', 'Physics', 'English', 'French', 'Economics'],
      careerPaths: ['Software Development', 'IT Management', 'Data Science', 'Cybersecurity', 'Digital Marketing'],
      color: '#f59e0b',
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Core': '#3b82f6',
      'Science': '#10b981',
      'Humanities': '#8b5cf6',
      'Language': '#ef4444',
      'Technology': '#f59e0b',
      'Social Science': '#06b6d4',
      'Arts': '#84cc16',
    };
    return colors[category] || '#64748b';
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
                Senior Secondary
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
                Forms 4-6 curriculum preparing students for WASSCE and university education with specialized streams.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { number: '3', label: 'Grade Levels', icon: <School /> },
              { number: '12', label: 'WASSCE Subjects', icon: <Assessment /> },
              { number: '4', label: 'Specialized Streams', icon: <TrendingUp /> },
              { number: '98%', label: 'WASSCE Pass Rate', icon: <EmojiEvents /> },
            ].map((stat, index) => (
              <Grid item xs={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Box sx={{ textAlign: 'center' }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        borderRadius: 3,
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
                      variant="h3"
                      sx={{
                        fontWeight: 800,
                        color: '#0f172a',
                        mb: 1,
                        fontSize: { xs: '1.75rem', md: '2.25rem' },
                      }}
                    >
                      {stat.number}
                    </Typography>
                    <Typography
                      variant="body1"
                      sx={{
                        color: '#64748b',
                        fontWeight: 500,
                      }}
                    >
                      {stat.label}
                    </Typography>
                  </Box>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Streams Section */}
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
              Specialized Streams
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Choose your academic path based on your interests and career goals
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {streams.map((stream, index) => (
              <Grid item xs={12} md={6} key={stream.name}>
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
                        borderColor: stream.color,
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
                            backgroundColor: `${stream.color}20`,
                            color: stream.color,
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
                            {stream.name}
                          </Typography>
                          <Chip
                            label="WASSCE Stream"
                            size="small"
                            sx={{
                              backgroundColor: `${stream.color}20`,
                              color: stream.color,
                              fontWeight: 600,
                            }}
                          />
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
                        {stream.description}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Core Subjects:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                        {stream.subjects.map((subject, idx) => (
                          <Chip
                            key={idx}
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

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Career Paths:
                      </Typography>
                      <List dense>
                        {stream.careerPaths.map((career, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <CheckCircle sx={{ fontSize: 16, color: stream.color }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {career}
                                </Typography>
                              }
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

      {/* Subjects Section */}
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
              WASSCE Subjects
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Comprehensive curriculum aligned with WASSCE requirements
            </Typography>
          </Box>

          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {['Core', 'Science', 'Humanities', 'Language', 'Technology', 'Social Science', 'Arts'].map((category) => (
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
                      <School />
                    </Box>
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                        {category} Subjects
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#64748b' }}>
                        {subjects.filter(subject => subject.category === category).length} subjects
                      </Typography>
                    </Box>
                  </Box>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  {subjects
                    .filter(subject => subject.category === category)
                    .map((subject, index) => (
                      <Box key={subject.id}>
                        <Box sx={{ p: 3 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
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
                              {subject.icon}
                            </Box>
                            <Box>
                              <Typography
                                variant="h6"
                                sx={{
                                  fontWeight: 700,
                                  color: '#1e293b',
                                }}
                              >
                                {subject.name}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: '#64748b',
                                  }}
                                >
                                  {subject.hours} hours per week
                                </Typography>
                                {subject.wassce && (
                                  <Chip
                                    label="WASSCE"
                                    size="small"
                                    sx={{
                                      backgroundColor: '#10b98120',
                                      color: '#10b981',
                                      fontWeight: 600,
                                      fontSize: '0.7rem',
                                    }}
                                  />
                                )}
                              </Box>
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
                            {subject.description}
                          </Typography>

                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                            Learning Objectives:
                          </Typography>
                          <List dense>
                            {subject.objectives.map((objective, idx) => (
                              <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                                <ListItemIcon sx={{ minWidth: 24 }}>
                                  <EmojiEvents sx={{ fontSize: 16, color: '#10b981' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={
                                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                      {objective}
                                    </Typography>
                                  }
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Box>
                        {index < subjects.filter(s => s.category === category).length - 1 && (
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

      {/* WASSCE Preparation Section */}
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
                WASSCE Excellence Program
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
                Comprehensive preparation for WASSCE with 98% pass rate. Specialized coaching, practice exams, and personalized support.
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
                  startIcon={<Assessment />}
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
                  Learn About WASSCE Prep
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<School />}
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
                  View Results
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

export default SeniorSecondaryPage;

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
  Schedule,
  Person,
  CheckCircle,
  ExpandMore,
  TrendingUp,
  Groups,
  Assessment,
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
}

interface GradeLevel {
  grade: string;
  age: string;
  description: string;
  focus: string[];
  subjects: string[];
}

const JuniorSecondaryPage: React.FC = () => {
  const [expanded, setExpanded] = useState<string | false>('core');

  const subjects: Subject[] = [
    {
      id: 1,
      name: 'Mathematics',
      category: 'Core',
      description: 'Foundation in algebra, geometry, and problem-solving skills.',
      hours: 6,
      objectives: [
        'Develop logical thinking and problem-solving skills',
        'Master basic algebraic concepts and operations',
        'Understand geometric principles and applications',
        'Apply mathematical concepts to real-world situations'
      ],
      icon: <Calculate />,
    },
    {
      id: 2,
      name: 'English Language',
      category: 'Core',
      description: 'Comprehensive language skills including reading, writing, and communication.',
      hours: 5,
      objectives: [
        'Improve reading comprehension and vocabulary',
        'Develop effective writing skills',
        'Enhance oral communication abilities',
        'Master grammar and language structure'
      ],
      icon: <Language />,
    },
    {
      id: 3,
      name: 'Integrated Science',
      category: 'Core',
      description: 'Combined study of Physics, Chemistry, and Biology fundamentals.',
      hours: 5,
      objectives: [
        'Understand basic scientific principles',
        'Develop laboratory skills and safety awareness',
        'Apply scientific method to problem-solving',
        'Connect science to everyday life'
      ],
      icon: <Science />,
    },
    {
      id: 4,
      name: 'Social Studies',
      category: 'Core',
      description: 'History, Geography, and Civics education for informed citizenship.',
      hours: 4,
      objectives: [
        'Learn about Sierra Leone and world history',
        'Understand geographical concepts and maps',
        'Develop civic awareness and responsibility',
        'Appreciate cultural diversity and heritage'
      ],
      icon: <History />,
    },
    {
      id: 5,
      name: 'French',
      category: 'Language',
      description: 'Introduction to French language and Francophone culture.',
      hours: 3,
      objectives: [
        'Learn basic French vocabulary and grammar',
        'Develop conversational skills',
        'Understand Francophone culture',
        'Prepare for advanced French studies'
      ],
      icon: <Language />,
    },
    {
      id: 6,
      name: 'Computer Studies',
      category: 'Technology',
      description: 'Introduction to computer literacy and digital skills.',
      hours: 2,
      objectives: [
        'Learn basic computer operations',
        'Develop typing and word processing skills',
        'Understand internet safety and research',
        'Introduction to programming concepts'
      ],
      icon: <Computer />,
    },
    {
      id: 7,
      name: 'Physical Education',
      category: 'Physical',
      description: 'Sports, fitness, and health education for physical well-being.',
      hours: 2,
      objectives: [
        'Develop physical fitness and coordination',
        'Learn various sports and games',
        'Understand health and nutrition principles',
        'Build teamwork and sportsmanship'
      ],
      icon: <Groups />,
    },
    {
      id: 8,
      name: 'Religious & Moral Education',
      category: 'Values',
      description: 'Moral development and understanding of different faiths.',
      hours: 2,
      objectives: [
        'Develop moral and ethical reasoning',
        'Learn about different religions and beliefs',
        'Understand values of tolerance and respect',
        'Build character and integrity'
      ],
      icon: <Person />,
    },
  ];

  const gradeLevels: GradeLevel[] = [
    {
      grade: 'Form 1 (Grade 7)',
      age: '12-13 years',
      description: 'Foundation year focusing on transition from primary to secondary education.',
      focus: [
        'Adaptation to secondary school environment',
        'Building strong academic foundations',
        'Developing study skills and habits',
        'Introduction to new subjects'
      ],
      subjects: ['Mathematics', 'English', 'Integrated Science', 'Social Studies', 'French', 'Computer Studies', 'Physical Education', 'Religious Education'],
    },
    {
      grade: 'Form 2 (Grade 8)',
      age: '13-14 years',
      description: 'Building on Form 1 foundations with increased academic rigor.',
      focus: [
        'Strengthening core subject knowledge',
        'Developing critical thinking skills',
        'Introduction to more complex concepts',
        'Building confidence in academic abilities'
      ],
      subjects: ['Mathematics', 'English', 'Integrated Science', 'Social Studies', 'French', 'Computer Studies', 'Physical Education', 'Religious Education'],
    },
    {
      grade: 'Form 3 (Grade 9)',
      age: '14-15 years',
      description: 'Preparation for senior secondary with advanced academic content.',
      focus: [
        'Advanced academic preparation',
        'WASSCE readiness assessment',
        'Subject specialization introduction',
        'Career guidance and planning'
      ],
      subjects: ['Mathematics', 'English', 'Integrated Science', 'Social Studies', 'French', 'Computer Studies', 'Physical Education', 'Religious Education'],
    },
  ];

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Core': '#3b82f6',
      'Language': '#10b981',
      'Technology': '#8b5cf6',
      'Physical': '#f59e0b',
      'Values': '#ef4444',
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
      <Box sx={{ 
        py: { xs: 10, md: 16 }, 
        bgcolor: 'background.default',
        backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.6) 100%), url(https://images.unsplash.com/photo-1560785496-3c9d27877182?q=80&w=1600&auto=format&fit=crop)',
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
                Junior Secondary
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
                Forms 1-3 curriculum designed to build strong academic foundations and prepare students for senior secondary education.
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
              { number: '8', label: 'Core Subjects', icon: <Assessment /> },
              { number: '30', label: 'Hours per Week', icon: <Schedule /> },
              { number: '95%', label: 'Promotion Rate', icon: <TrendingUp /> },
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

      {/* Grade Levels Section */}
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
              Grade Levels
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Progressive curriculum designed for each grade level
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {gradeLevels.map((level, index) => (
              <Grid item xs={12} md={4} key={level.grade}>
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
                            {level.grade}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#64748b',
                            }}
                          >
                            Age: {level.age}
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
                        {level.description}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Key Focus Areas:
                      </Typography>
                      <List dense>
                        {level.focus.map((focus, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {focus}
                                </Typography>
                              }
                            />
                          </ListItem>
                        ))}
                      </List>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Subjects:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {level.subjects.map((subject, idx) => (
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
              Subject Curriculum
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Comprehensive curriculum covering all essential subjects
            </Typography>
          </Box>

          <Box sx={{ maxWidth: 800, mx: 'auto' }}>
            {['Core', 'Language', 'Technology', 'Physical', 'Values'].map((category) => (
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
                              <Typography
                                variant="body2"
                                sx={{
                                  color: '#64748b',
                                }}
                              >
                                {subject.hours} hours per week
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

      {/* Assessment Section */}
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
                Assessment & Evaluation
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
                Continuous assessment through tests, projects, and practical work to ensure comprehensive learning and progress tracking.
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
                  View Assessment Policy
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
                  Learn More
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

export default JuniorSecondaryPage;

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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Divider,
} from '@mui/material';
import {
  School,
  Assessment,
  TrendingUp,


  Person,
  CheckCircle,

  Groups,
  Psychology,
  Computer,
  Science,
  Language,
  Calculate,
  History,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface WASSCESubject {
  id: number;
  name: string;
  code: string;
  type: 'Core' | 'Elective';
  description: string;
  passRate: number;
  icon: React.ReactElement;
}

interface PreparationProgram {
  id: number;
  name: string;
  description: string;
  duration: string;
  features: string[];
  target: string;
  icon: React.ReactElement;
}

interface ExamResult {
  year: string;
  totalStudents: number;
  passRate: number;
  distinctionRate: number;
  credits: number;
}

const WASSCEPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState('all');

  const wassceSubjects: WASSCESubject[] = [
    {
      id: 1,
      name: 'Mathematics',
      code: 'MATH',
      type: 'Core',
      description: 'Advanced mathematics including algebra, geometry, and calculus.',
      passRate: 95,
      icon: <Calculate />,
    },
    {
      id: 2,
      name: 'English Language',
      code: 'ENG',
      type: 'Core',
      description: 'Language skills, comprehension, and essay writing.',
      passRate: 92,
      icon: <Language />,
    },
    {
      id: 3,
      name: 'Physics',
      code: 'PHY',
      type: 'Elective',
      description: 'Mechanics, electricity, waves, and modern physics.',
      passRate: 88,
      icon: <Science />,
    },
    {
      id: 4,
      name: 'Chemistry',
      code: 'CHEM',
      type: 'Elective',
      description: 'Organic, inorganic, and physical chemistry.',
      passRate: 90,
      icon: <Science />,
    },
    {
      id: 5,
      name: 'Biology',
      code: 'BIO',
      type: 'Elective',
      description: 'Cell biology, genetics, ecology, and human biology.',
      passRate: 93,
      icon: <Science />,
    },
    {
      id: 6,
      name: 'History',
      code: 'HIST',
      type: 'Elective',
      description: 'World history with focus on African history.',
      passRate: 89,
      icon: <History />,
    },
    {
      id: 7,
      name: 'Geography',
      code: 'GEO',
      type: 'Elective',
      description: 'Physical and human geography.',
      passRate: 91,
      icon: <History />,
    },
    {
      id: 8,
      name: 'French',
      code: 'FREN',
      type: 'Elective',
      description: 'French language and literature.',
      passRate: 87,
      icon: <Language />,
    },
    {
      id: 9,
      name: 'Computer Science',
      code: 'CS',
      type: 'Elective',
      description: 'Programming, computer systems, and applications.',
      passRate: 94,
      icon: <Computer />,
    },
    {
      id: 10,
      name: 'Economics',
      code: 'ECON',
      type: 'Elective',
      description: 'Microeconomics, macroeconomics, and economic systems.',
      passRate: 86,
      icon: <TrendingUp />,
    },
  ];

  const preparationPrograms: PreparationProgram[] = [
    {
      id: 1,
      name: 'Intensive Review Program',
      description: 'Comprehensive review of all WASSCE subjects with expert teachers.',
      duration: '6 months',
      features: [
        'Daily intensive classes',
        'Practice exams every week',
        'Individual tutoring sessions',
        'Study groups and peer learning',
        'Mock WASSCE examinations'
      ],
      target: 'All WASSCE candidates',
      icon: <School />,
    },
    {
      id: 2,
      name: 'Subject-Specific Coaching',
      description: 'Specialized coaching for challenging subjects with experienced teachers.',
      duration: '4 months',
      features: [
        'Small group sessions (max 8 students)',
        'Advanced problem-solving techniques',
        'Subject-specific study materials',
        'Regular progress assessments',
        'Exam strategy training'
      ],
      target: 'Students needing subject support',
      icon: <Person />,
    },
    {
      id: 3,
      name: 'Mock Examination Series',
      description: 'Regular mock examinations to simulate real WASSCE conditions.',
      duration: '3 months',
      features: [
        'Monthly mock examinations',
        'Real WASSCE timing and conditions',
        'Detailed performance analysis',
        'Individual feedback sessions',
        'Improvement tracking'
      ],
      target: 'Final year students',
      icon: <Assessment />,
    },
    {
      id: 4,
      name: 'Stress Management & Study Skills',
      description: 'Psychological support and study techniques for exam success.',
      duration: '2 months',
      features: [
        'Stress management workshops',
        'Effective study techniques',
        'Time management training',
        'Memory enhancement strategies',
        'Confidence building sessions'
      ],
      target: 'All students',
      icon: <Psychology />,
    },
  ];

  const examResults: ExamResult[] = [
    { year: '2023', totalStudents: 150, passRate: 98, distinctionRate: 25, credits: 120 },
    { year: '2022', totalStudents: 145, passRate: 96, distinctionRate: 22, credits: 115 },
    { year: '2021', totalStudents: 140, passRate: 95, distinctionRate: 20, credits: 110 },
    { year: '2020', totalStudents: 135, passRate: 94, distinctionRate: 18, credits: 105 },
  ];

  const getSubjectTypeColor = (type: string) => {
    return type === 'Core' ? '#ef4444' : '#3b82f6';
  };

  const getPassRateColor = (rate: number) => {
    if (rate >= 90) return '#10b981';
    if (rate >= 80) return '#f59e0b';
    return '#ef4444';
  };

  const filteredSubjects = selectedSubject === 'all' 
    ? wassceSubjects 
    : wassceSubjects.filter(subject => subject.type === selectedSubject);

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
                WASSCE Preparation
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
                Comprehensive preparation for the West African Senior School Certificate Examination with 98% pass rate.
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
              { number: '98%', label: 'Pass Rate', icon: <TrendingUp /> },
              { number: '10', label: 'WASSCE Subjects', icon: <Assessment /> },
              { number: '4', label: 'Preparation Programs', icon: <School /> },
              { number: '150+', label: 'Students Annually', icon: <Groups /> },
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

      {/* WASSCE Subjects Section */}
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
              WASSCE Subjects
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
                mb: 4,
              }}
            >
              Comprehensive coverage of all WASSCE subjects with excellent pass rates
            </Typography>
          </Box>

          {/* Subject Filter */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mb: 4, flexWrap: 'wrap' }}>
            <Button
              variant={selectedSubject === 'all' ? 'contained' : 'outlined'}
              onClick={() => setSelectedSubject('all')}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: selectedSubject === 'all' ? '#10b981' : 'transparent',
                borderColor: '#10b981',
                color: selectedSubject === 'all' ? 'white' : '#10b981',
                '&:hover': {
                  backgroundColor: selectedSubject === 'all' ? '#059669' : '#f8fafc',
                },
              }}
            >
              All Subjects
            </Button>
            <Button
              variant={selectedSubject === 'Core' ? 'contained' : 'outlined'}
              onClick={() => setSelectedSubject('Core')}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: selectedSubject === 'Core' ? '#ef4444' : 'transparent',
                borderColor: '#ef4444',
                color: selectedSubject === 'Core' ? 'white' : '#ef4444',
                '&:hover': {
                  backgroundColor: selectedSubject === 'Core' ? '#dc2626' : '#fef2f2',
                },
              }}
            >
              Core Subjects
            </Button>
            <Button
              variant={selectedSubject === 'Elective' ? 'contained' : 'outlined'}
              onClick={() => setSelectedSubject('Elective')}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: selectedSubject === 'Elective' ? '#3b82f6' : 'transparent',
                borderColor: '#3b82f6',
                color: selectedSubject === 'Elective' ? 'white' : '#3b82f6',
                '&:hover': {
                  backgroundColor: selectedSubject === 'Elective' ? '#2563eb' : '#eff6ff',
                },
              }}
            >
              Elective Subjects
            </Button>
          </Box>

          <Grid container spacing={4}>
            {filteredSubjects.map((subject, index) => (
              <Grid item xs={12} md={6} key={subject.id}>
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
                          {subject.icon}
                        </Box>
                        <Box>
                          <Typography
                            variant="h5"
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
                            Code: {subject.code}
                          </Typography>
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Chip
                          label={subject.type}
                          size="small"
                          sx={{
                            backgroundColor: `${getSubjectTypeColor(subject.type)}20`,
                            color: getSubjectTypeColor(subject.type),
                            fontWeight: 600,
                          }}
                        />
                        <Chip
                          label={`${subject.passRate}% Pass Rate`}
                          size="small"
                          sx={{
                            backgroundColor: `${getPassRateColor(subject.passRate)}20`,
                            color: getPassRateColor(subject.passRate),
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                        }}
                      >
                        {subject.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Preparation Programs Section */}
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
              Preparation Programs
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Specialized programs designed to maximize your WASSCE success
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {preparationPrograms.map((program, index) => (
              <Grid item xs={12} md={6} key={program.id}>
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
                          {program.icon}
                        </Box>
                        <Box>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                            }}
                          >
                            {program.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              color: '#64748b',
                            }}
                          >
                            Duration: {program.duration}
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
                        {program.description}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                        Program Features:
                      </Typography>
                      <List dense>
                        {program.features.map((feature, idx) => (
                          <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {feature}
                                </Typography>
                              }
                            />
                          </ListItem>
                        ))}
                      </List>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600 }}>
                        Target: {program.target}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Exam Results Section */}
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
              WASSCE Results
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Consistent excellence in WASSCE performance over the years
            </Typography>
          </Box>

          <TableContainer component={Paper} sx={{ borderRadius: 3, overflow: 'hidden' }}>
            <Table>
              <TableHead sx={{ backgroundColor: '#f8fafc' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>Year</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#1e293b' }}>Total Students</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#1e293b' }}>Pass Rate</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#1e293b' }}>Distinction Rate</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 600, color: '#1e293b' }}>Credits</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {examResults.map((result, index) => (
                  <TableRow key={result.year} sx={{ '&:hover': { backgroundColor: '#f8fafc' } }}>
                    <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>{result.year}</TableCell>
                    <TableCell align="center">{result.totalStudents}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={`${result.passRate}%`}
                        size="small"
                        sx={{
                          backgroundColor: '#10b98120',
                          color: '#10b981',
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={`${result.distinctionRate}%`}
                        size="small"
                        sx={{
                          backgroundColor: '#f59e0b20',
                          color: '#f59e0b',
                          fontWeight: 600,
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">{result.credits}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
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
                Ready to Excel in WASSCE?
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
                Join our WASSCE preparation programs and achieve your academic goals with our proven track record of success.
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
                  startIcon={<School />}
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
                  Enroll Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Assessment />}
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

export default WASSCEPage;

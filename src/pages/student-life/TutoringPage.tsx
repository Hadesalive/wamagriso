import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Paper,

} from '@mui/material';
import {
  Search,
  FilterList,
  School,
  Person,
  Groups,
  Schedule,
  LocationOn,
  TrendingUp,
  EmojiEvents,
  CheckCircle,

  Book,
  Science,
  Language,
  Calculate,
  History,

  Computer,

} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Tutor {
  id: number;
  name: string;
  subject: string;
  grade: string;
  image: string;
  bio: string;
  qualifications: string[];
  availability: string;
  rating: number;
  studentsHelped: number;
}

interface TutoringService {
  id: number;
  title: string;
  description: string;
  type: 'individual' | 'group' | 'peer' | 'online';
  subject: string;
  duration: string;
  schedule: string;
  location: string;
  capacity: number;
}

interface StudyResource {
  id: number;
  title: string;
  description: string;
  subject: string;
  type: 'worksheet' | 'video' | 'guide' | 'practice-test';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  downloadLink: string;
}

const TutoringPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [activeTab, setActiveTab] = useState(0);

  const tutors: Tutor[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      subject: 'Mathematics',
      grade: 'Grade 12',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Mathematics tutor with 5+ years of experience. Specializes in calculus, algebra, and statistics. Patient and encouraging teaching style.',
      qualifications: [
        'A+ in Advanced Mathematics',
        'Peer Tutoring Certification',
        'Mathematics Competition Winner',
        '3+ years tutoring experience'
      ],
      availability: 'Monday - Friday, 3:30 PM - 5:30 PM',
      rating: 4.9,
      studentsHelped: 45,
    },
    {
      id: 2,
      name: 'Michael Sesay',
      subject: 'Physics',
      grade: 'Grade 11',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Physics enthusiast with strong background in mechanics and thermodynamics. Makes complex concepts easy to understand.',
      qualifications: [
        'A+ in Physics',
        'Science Fair Winner',
        'Physics Olympiad Participant',
        '2+ years tutoring experience'
      ],
      availability: 'Tuesday, Thursday 4:00 PM - 6:00 PM',
      rating: 4.8,
      studentsHelped: 32,
    },
    {
      id: 3,
      name: 'Fatima Bangura',
      subject: 'English Literature',
      grade: 'Grade 12',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Passionate about literature and creative writing. Helps students improve essay writing and literary analysis skills.',
      qualifications: [
        'A+ in English Literature',
        'Creative Writing Award Winner',
        'School Newspaper Editor',
        '4+ years tutoring experience'
      ],
      availability: 'Monday, Wednesday, Friday 3:00 PM - 5:00 PM',
      rating: 4.9,
      studentsHelped: 38,
    },
    {
      id: 4,
      name: 'Ibrahim Koroma',
      subject: 'Chemistry',
      grade: 'Grade 11',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Chemistry tutor with expertise in organic and inorganic chemistry. Provides hands-on learning experiences.',
      qualifications: [
        'A+ in Chemistry',
        'Chemistry Lab Assistant',
        'Science Club President',
        '3+ years tutoring experience'
      ],
      availability: 'Tuesday, Thursday 3:30 PM - 5:30 PM',
      rating: 4.7,
      studentsHelped: 28,
    },
    {
      id: 5,
      name: 'Aminata Conteh',
      subject: 'French',
      grade: 'Grade 12',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Native French speaker with excellent communication skills. Helps students with pronunciation and conversation.',
      qualifications: [
        'Native French Speaker',
        'French Language Certificate',
        'Exchange Program Participant',
        '2+ years tutoring experience'
      ],
      availability: 'Monday, Wednesday 4:00 PM - 6:00 PM',
      rating: 4.8,
      studentsHelped: 25,
    },
    {
      id: 6,
      name: 'David Kamara',
      subject: 'Computer Science',
      grade: 'Grade 12',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Programming enthusiast with expertise in Python, Java, and web development. Patient teacher for beginners.',
      qualifications: [
        'A+ in Computer Science',
        'Programming Competition Winner',
        'Tech Club Founder',
        '3+ years tutoring experience'
      ],
      availability: 'Friday 3:00 PM - 6:00 PM',
      rating: 4.9,
      studentsHelped: 35,
    },
  ];

  const tutoringServices: TutoringService[] = [
    {
      id: 1,
      title: 'Individual Tutoring',
      description: 'One-on-one tutoring sessions tailored to your specific needs and learning style.',
      type: 'individual',
      subject: 'All Subjects',
      duration: '60 minutes',
      schedule: 'Flexible scheduling',
      location: 'Study Rooms',
      capacity: 1,
    },
    {
      id: 2,
      title: 'Group Study Sessions',
      description: 'Collaborative learning in small groups of 3-5 students with similar academic goals.',
      type: 'group',
      subject: 'All Subjects',
      duration: '90 minutes',
      schedule: 'Weekly sessions',
      location: 'Library Study Rooms',
      capacity: 5,
    },
    {
      id: 3,
      title: 'Peer Tutoring Program',
      description: 'Student-to-student tutoring where advanced students help their peers.',
      type: 'peer',
      subject: 'All Subjects',
      duration: '45 minutes',
      schedule: 'As needed',
      location: 'Various locations',
      capacity: 2,
    },
    {
      id: 4,
      title: 'Online Tutoring',
      description: 'Virtual tutoring sessions for students who prefer remote learning.',
      type: 'online',
      subject: 'All Subjects',
      duration: '60 minutes',
      schedule: 'Flexible scheduling',
      location: 'Online Platform',
      capacity: 1,
    },
  ];

  const studyResources: StudyResource[] = [
    {
      id: 1,
      title: 'Mathematics Practice Worksheets',
      description: 'Comprehensive worksheets covering algebra, geometry, and calculus topics.',
      subject: 'Mathematics',
      type: 'worksheet',
      difficulty: 'intermediate',
      downloadLink: '#',
    },
    {
      id: 2,
      title: 'Physics Problem-Solving Guide',
      description: 'Step-by-step guide to solving physics problems with examples.',
      subject: 'Physics',
      type: 'guide',
      difficulty: 'advanced',
      downloadLink: '#',
    },
    {
      id: 3,
      title: 'English Essay Writing Tips',
      description: 'Video tutorial on effective essay writing techniques and structure.',
      subject: 'English',
      type: 'video',
      difficulty: 'beginner',
      downloadLink: '#',
    },
    {
      id: 4,
      title: 'Chemistry Practice Tests',
      description: 'Mock exams for organic and inorganic chemistry topics.',
      subject: 'Chemistry',
      type: 'practice-test',
      difficulty: 'advanced',
      downloadLink: '#',
    },
  ];

  const subjects = ['all', 'Mathematics', 'Physics', 'English', 'Chemistry', 'French', 'Computer Science', 'Biology', 'History'];

  const getSubjectIcon = (subject: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Mathematics': <Calculate />,
      'Physics': <Science />,
      'English': <Language />,
      'Chemistry': <Science />,
      'French': <Language />,
      'Computer Science': <Computer />,
      'Biology': <Science />,
      'History': <History />,
    };
    return icons[subject] || <Book />;
  };

  const getSubjectColor = (subject: string) => {
    const colors: { [key: string]: string } = {
      'Mathematics': '#3b82f6',
      'Physics': '#10b981',
      'English': '#8b5cf6',
      'Chemistry': '#f59e0b',
      'French': '#ef4444',
      'Computer Science': '#06b6d4',
      'Biology': '#84cc16',
      'History': '#f97316',
    };
    return colors[subject] || '#64748b';
  };

  const getServiceTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'individual': '#3b82f6',
      'group': '#10b981',
      'peer': '#8b5cf6',
      'online': '#f59e0b',
    };
    return colors[type] || '#64748b';
  };

  const filteredTutors = tutors.filter(tutor => {
    const matchesSearch = tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tutor.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || tutor.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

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
                Academic Support & Tutoring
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
                Get the academic support you need to succeed. Our peer tutors and study resources are here to help you excel.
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
              { number: '25+', label: 'Peer Tutors', icon: <Person /> },
              { number: '200+', label: 'Students Helped', icon: <Groups /> },
              { number: '95%', label: 'Success Rate', icon: <TrendingUp /> },
              { number: '4.8/5', label: 'Average Rating', icon: <EmojiEvents /> },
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

      {/* Tabs Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              {['Our Tutors', 'Services', 'Study Resources'].map((tab, index) => (
                <Button
                  key={tab}
                  onClick={() => setActiveTab(index)}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 600,
                    fontSize: '1rem',
                    color: activeTab === index ? '#10b981' : '#64748b',
                    borderBottom: activeTab === index ? '3px solid #10b981' : '3px solid transparent',
                    borderRadius: 0,
                    px: 3,
                    py: 2,
                    '&:hover': {
                      backgroundColor: 'transparent',
                      color: '#10b981',
                    },
                  }}
                >
                  {tab}
                </Button>
              ))}
            </Box>
          </Box>

          {/* Tutors Tab */}
          {activeTab === 0 && (
            <Box>
              {/* Search and Filter */}
              <Box sx={{ mb: 6 }}>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      placeholder="Search tutors by name or subject..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search sx={{ color: '#64748b' }} />
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: 'white',
                          borderRadius: 3,
                          border: '1px solid #e2e8f0',
                          '&:hover': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused': {
                            borderColor: '#10b981',
                          },
                        },
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <FormControl fullWidth>
                      <InputLabel>Subject</InputLabel>
                      <Select
                        value={selectedSubject}
                        label="Subject"
                        onChange={(e) => setSelectedSubject(e.target.value)}
                        startAdornment={
                          <InputAdornment position="start">
                            <FilterList sx={{ color: '#64748b' }} />
                          </InputAdornment>
                        }
                        sx={{
                          backgroundColor: 'white',
                          borderRadius: 3,
                          border: '1px solid #e2e8f0',
                          '&:hover': {
                            borderColor: '#10b981',
                          },
                          '&.Mui-focused': {
                            borderColor: '#10b981',
                          },
                        }}
                      >
                        {subjects.map((subject) => (
                          <MenuItem key={subject} value={subject}>
                            {subject === 'all' ? 'All Subjects' : subject}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} md={3}>
                    <Box sx={{ 
                      p: 2, 
                      borderRadius: 3, 
                      backgroundColor: 'white',
                      border: '1px solid #e2e8f0',
                      textAlign: 'center',
                    }}>
                      <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500 }}>
                        {filteredTutors.length} tutor{filteredTutors.length !== 1 ? 's' : ''} found
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              {/* Tutors Grid */}
              <Grid container spacing={4}>
                {filteredTutors.map((tutor, index) => (
                  <Grid item xs={12} md={6} key={tutor.id}>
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
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                            <Avatar
                              src={tutor.image}
                              alt={tutor.name}
                              sx={{
                                width: 80,
                                height: 80,
                                border: '3px solid #10b981',
                              }}
                            />
                            <Box>
                              <Typography
                                variant="h5"
                                sx={{
                                  fontWeight: 700,
                                  color: '#1e293b',
                                  mb: 1,
                                }}
                              >
                                {tutor.name}
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: '#10b981',
                                  fontWeight: 600,
                                  mb: 1,
                                }}
                              >
                                {tutor.subject} • {tutor.grade}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                  ⭐ {tutor.rating}/5
                                </Typography>
                                <Typography variant="body2" sx={{ color: '#64748b' }}>
                                  {tutor.studentsHelped} students helped
                                </Typography>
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
                            {tutor.bio}
                          </Typography>

                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                            Qualifications:
                          </Typography>
                          <List dense>
                            {tutor.qualifications.map((qualification, idx) => (
                              <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                                <ListItemIcon sx={{ minWidth: 24 }}>
                                  <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={
                                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                      {qualification}
                                    </Typography>
                                  }
                                />
                              </ListItem>
                            ))}
                          </List>

                          <Box sx={{ mt: 3, p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                            <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                              Availability:
                            </Typography>
                            <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                              {tutor.availability}
                            </Typography>
                          </Box>
                        </CardContent>
                        <CardActions sx={{ px: 4, pb: 4 }}>
                          <Button
                            variant="outlined"
                            size="small"
                            sx={{
                              borderColor: '#10b981',
                              color: '#10b981',
                              textTransform: 'none',
                              fontWeight: 600,
                              '&:hover': {
                                borderColor: '#059669',
                                backgroundColor: 'rgba(16, 185, 129, 0.04)',
                              },
                            }}
                          >
                            Book Session
                          </Button>
                        </CardActions>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Services Tab */}
          {activeTab === 1 && (
            <Box>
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
                  Tutoring Services
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Choose the tutoring format that works best for your learning style
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {tutoringServices.map((service, index) => (
                  <Grid item xs={12} md={6} key={service.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -4 }}
                    >
                      <Paper
                        sx={{
                          p: 4,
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
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                          <Chip
                            label={service.type}
                            size="small"
                            sx={{
                              backgroundColor: `${getServiceTypeColor(service.type)}20`,
                              color: getServiceTypeColor(service.type),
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
                            mb: 2,
                          }}
                        >
                          {service.title}
                        </Typography>
                        
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {service.description}
                        </Typography>

                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Book sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Subject: {service.subject}
                                </Typography>
                              }
                            />
                          </ListItem>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Duration: {service.duration}
                                </Typography>
                              }
                            />
                          </ListItem>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <LocationOn sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Location: {service.location}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        <Button
                          variant="outlined"
                          size="small"
                          sx={{
                            borderColor: '#10b981',
                            color: '#10b981',
                            textTransform: 'none',
                            fontWeight: 600,
                            mt: 2,
                            '&:hover': {
                              borderColor: '#059669',
                              backgroundColor: 'rgba(16, 185, 129, 0.04)',
                            },
                          }}
                        >
                          Learn More
                        </Button>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Study Resources Tab */}
          {activeTab === 2 && (
            <Box>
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
                  Study Resources
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Access free study materials and practice resources
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {studyResources.map((resource, index) => (
                  <Grid item xs={12} md={6} key={resource.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Paper
                        sx={{
                          p: 4,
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
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                          <Box
                            sx={{
                              width: 48,
                              height: 48,
                              borderRadius: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: `${getSubjectColor(resource.subject)}20`,
                              color: getSubjectColor(resource.subject),
                            }}
                          >
                            {getSubjectIcon(resource.subject)}
                          </Box>
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 700,
                                color: '#1e293b',
                              }}
                            >
                              {resource.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#64748b',
                              }}
                            >
                              {resource.subject} • {resource.difficulty}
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
                          {resource.description}
                        </Typography>

                        <Button
                          variant="outlined"
                          size="small"
                          sx={{
                            borderColor: '#10b981',
                            color: '#10b981',
                            textTransform: 'none',
                            fontWeight: 600,
                            '&:hover': {
                              borderColor: '#059669',
                              backgroundColor: 'rgba(16, 185, 129, 0.04)',
                            },
                          }}
                        >
                          Download Resource
                        </Button>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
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
            <Box sx={{ textAlign: 'center' }}>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                  color: '#0f172a',
                }}
              >
                Get the Academic Support You Need
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  color: '#64748b',
                  maxWidth: 600,
                  mx: 'auto',
                  fontWeight: 400,
                }}
              >
                Don't struggle alone. Our peer tutors and study resources are here to help you succeed academically.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<School />}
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
                Book a Tutoring Session
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default TutoringPage;

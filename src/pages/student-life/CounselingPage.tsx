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
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,

} from '@mui/material';
import {
  Psychology,
  Support,
  Schedule,
  Person,
  Phone,
  Email,

  Groups,
  School,
  TrendingUp,


  CheckCircle,
  AccessTime,
  Security,
  Public,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Counselor {
  id: number;
  name: string;
  specialization: string;
  image: string;
  bio: string;
  qualifications: string[];
  availability: string;
  email: string;
  phone: string;
}

interface Service {
  id: number;
  title: string;
  description: string;
  type: 'individual' | 'group' | 'crisis' | 'academic';
  duration: string;
  frequency: string;
  target: string;
}

interface Resource {
  id: number;
  title: string;
  description: string;
  category: 'mental-health' | 'academic' | 'career' | 'crisis';
  availability: string;
  contact: string;
}

const CounselingPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const counselors: Counselor[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'Mental Health & Wellness',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Licensed clinical psychologist with 10+ years of experience in adolescent mental health. Specializes in anxiety, depression, and stress management.',
      qualifications: [
        'PhD in Clinical Psychology',
        'Licensed Clinical Psychologist',
        'Certified in CBT and DBT',
        'Adolescent Mental Health Specialist'
      ],
      availability: 'Monday - Friday, 8:00 AM - 4:00 PM',
      email: 'sarah.johnson@wamagriso.edu',
      phone: '+232 76 123 456',
    },
    {
      id: 2,
      name: 'Mr. Michael Sesay',
      specialization: 'Academic & Career Counseling',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Academic counselor with expertise in college preparation, career guidance, and study skills development. Helps students navigate academic challenges.',
      qualifications: [
        'MSc in Educational Psychology',
        'Certified Career Counselor',
        'College Admissions Specialist',
        'Study Skills Expert'
      ],
      availability: 'Monday - Friday, 9:00 AM - 5:00 PM',
      email: 'michael.sesay@wamagriso.edu',
      phone: '+232 76 234 567',
    },
    {
      id: 3,
      name: 'Ms. Fatima Bangura',
      specialization: 'Crisis Intervention & Support',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Crisis counselor specializing in immediate support, trauma recovery, and emergency mental health services. Available 24/7 for urgent situations.',
      qualifications: [
        'MA in Crisis Counseling',
        'Certified Crisis Intervention Specialist',
        'Trauma Recovery Expert',
        'Emergency Response Coordinator'
      ],
      availability: '24/7 Emergency Support',
      email: 'fatima.bangura@wamagriso.edu',
      phone: '+232 76 345 678',
    },
  ];

  const services: Service[] = [
    {
      id: 1,
      title: 'Individual Counseling',
      description: 'One-on-one sessions to address personal, emotional, and academic concerns in a confidential setting.',
      type: 'individual',
      duration: '45-60 minutes',
      frequency: 'Weekly or as needed',
      target: 'All students',
    },
    {
      id: 2,
      title: 'Group Therapy Sessions',
      description: 'Supportive group sessions focusing on common issues like stress management, social skills, and peer relationships.',
      type: 'group',
      duration: '60-90 minutes',
      frequency: 'Weekly',
      target: 'Students with similar concerns',
    },
    {
      id: 3,
      title: 'Crisis Intervention',
      description: 'Immediate support and intervention for students experiencing mental health crises or emergencies.',
      type: 'crisis',
      duration: 'As needed',
      frequency: '24/7 availability',
      target: 'Students in crisis',
    },
    {
      id: 4,
      title: 'Academic Support Counseling',
      description: 'Guidance on study skills, time management, test anxiety, and academic goal setting.',
      type: 'academic',
      duration: '30-45 minutes',
      frequency: 'Weekly or bi-weekly',
      target: 'Students with academic concerns',
    },
    {
      id: 5,
      title: 'Career Guidance',
      description: 'Assistance with career exploration, college selection, and future planning.',
      type: 'academic',
      duration: '45-60 minutes',
      frequency: 'Monthly or as needed',
      target: 'Grade 10-12 students',
    },
    {
      id: 6,
      title: 'Family Counseling',
      description: 'Support for family-related issues affecting student well-being and academic performance.',
      type: 'individual',
      duration: '60-90 minutes',
      frequency: 'As needed',
      target: 'Students and families',
    },
  ];

  const resources: Resource[] = [
    {
      id: 1,
      title: 'Mental Health Hotline',
      description: '24/7 confidential support for mental health emergencies and crisis situations.',
      category: 'crisis',
      availability: '24/7',
      contact: '+232 76 999 888',
    },
    {
      id: 2,
      title: 'Study Skills Workshop',
      description: 'Monthly workshops on effective study techniques, time management, and exam preparation.',
      category: 'academic',
      availability: 'First Tuesday of each month',
      contact: 'counseling@wamagriso.edu',
    },
    {
      id: 3,
      title: 'Career Assessment Tools',
      description: 'Online career assessment tools and personality tests to help students explore career options.',
      category: 'career',
      availability: 'Available online',
      contact: 'careers@wamagriso.edu',
    },
    {
      id: 4,
      title: 'Peer Support Group',
      description: 'Student-led support groups for various topics including stress, anxiety, and social issues.',
      category: 'mental-health',
      availability: 'Weekly meetings',
      contact: 'peersupport@wamagriso.edu',
    },
  ];

  const getServiceTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'individual': '#3b82f6',
      'group': '#10b981',
      'crisis': '#ef4444',
      'academic': '#f59e0b',
    };
    return colors[type] || '#64748b';
  };

  const getServiceTypeIcon = (type: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'individual': <Person />,
      'group': <Groups />,
      'crisis': <Support />,
      'academic': <School />,
    };
    return icons[type] || <Psychology />;
  };

  const getResourceCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'mental-health': '#8b5cf6',
      'academic': '#06b6d4',
      'career': '#84cc16',
      'crisis': '#ef4444',
    };
    return colors[category] || '#64748b';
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
                Counseling Services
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
                Professional mental health support, academic guidance, and crisis intervention services for all students.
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
              { number: '3', label: 'Licensed Counselors', icon: <Psychology /> },
              { number: '24/7', label: 'Crisis Support', icon: <Support /> },
              { number: '100%', label: 'Confidential Services', icon: <Security /> },
              { number: '95%', label: 'Student Satisfaction', icon: <TrendingUp /> },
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
              {['Our Counselors', 'Services', 'Resources'].map((tab, index) => (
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

          {/* Counselors Tab */}
          {activeTab === 0 && (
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
                  Meet Our Counseling Team
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Licensed professionals dedicated to supporting your mental health and academic success
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {counselors.map((counselor, index) => (
                  <Grid item xs={12} md={4} key={counselor.id}>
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
                        <CardContent sx={{ p: 4, textAlign: 'center' }}>
                          <Avatar
                            src={counselor.image}
                            alt={counselor.name}
                            sx={{
                              width: 120,
                              height: 120,
                              border: '4px solid #10b981',
                              mx: 'auto',
                              mb: 3,
                            }}
                          />
                          
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                              mb: 1,
                            }}
                          >
                            {counselor.name}
                          </Typography>
                          
                          <Typography
                            variant="h6"
                            sx={{
                              color: '#10b981',
                              fontWeight: 600,
                              mb: 3,
                            }}
                          >
                            {counselor.specialization}
                          </Typography>
                          
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#64748b',
                              lineHeight: 1.6,
                              mb: 3,
                            }}
                          >
                            {counselor.bio}
                          </Typography>

                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                            Qualifications:
                          </Typography>
                          <List dense>
                            {counselor.qualifications.map((qualification, idx) => (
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
                            <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem', mb: 2 }}>
                              {counselor.availability}
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                              <Button
                                size="small"
                                startIcon={<Email />}
                                sx={{
                                  color: '#10b981',
                                  textTransform: 'none',
                                  fontSize: '0.8rem',
                                }}
                              >
                                Email
                              </Button>
                              <Button
                                size="small"
                                startIcon={<Phone />}
                                sx={{
                                  color: '#10b981',
                                  textTransform: 'none',
                                  fontSize: '0.8rem',
                                }}
                              >
                                Call
                              </Button>
                            </Box>
                          </Box>
                        </CardContent>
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
                  Counseling Services
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Comprehensive support services tailored to meet your individual needs
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {services.map((service, index) => (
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
                            icon={getServiceTypeIcon(service.type)}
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
                              <AccessTime sx={{ fontSize: 16, color: '#10b981' }} />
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
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Frequency: {service.frequency}
                                </Typography>
                              }
                            />
                          </ListItem>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Groups sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Target: {service.target}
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
                          Schedule Session
                        </Button>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Resources Tab */}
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
                  Additional Resources
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Support tools, workshops, and emergency resources available to all students
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {resources.map((resource, index) => (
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
                              backgroundColor: `${getResourceCategoryColor(resource.category)}20`,
                              color: getResourceCategoryColor(resource.category),
                            }}
                          >
                            <Public sx={{ fontSize: 24 }} />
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
                              {resource.availability}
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

                        <Box sx={{ p: 2, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                            Contact:
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                            {resource.contact}
                          </Typography>
                        </Box>
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Container>
      </Box>

      {/* Emergency Contact Section */}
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
                background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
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
                Crisis Support Available 24/7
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
                If you or someone you know is in crisis, help is available immediately. Don't wait - reach out now.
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
                    color: '#ef4444',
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
                  Call Crisis Line: +232 76 999 888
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
                  Email: crisis@wamagriso.edu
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

export default CounselingPage;

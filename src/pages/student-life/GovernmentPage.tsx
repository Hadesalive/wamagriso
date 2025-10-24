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
  HowToVote,
  Groups,
  Campaign,
  EmojiEvents,
  Schedule,
  Public,
  Event,
  Assignment,
  CheckCircle,
  Pending,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface StudentLeader {
  id: number;
  name: string;
  position: string;
  grade: string;
  image: string;
  bio: string;
  achievements: string[];
  term: string;
}

interface Initiative {
  id: number;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'planned';
  impact: string;
  date: string;
  category: string;
}

interface Election {
  id: number;
  position: string;
  candidates: number;
  votingDate: string;
  status: 'upcoming' | 'active' | 'completed';
}

const GovernmentPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const studentLeaders: StudentLeader[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Student Body President',
      grade: 'Grade 12',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Passionate about student advocacy and community building. Leading initiatives for mental health awareness and environmental sustainability.',
      achievements: [
        'Founded Mental Health Awareness Club',
        'Led successful recycling program',
        'Student Voice Award recipient'
      ],
      term: '2023-2024',
    },
    {
      id: 2,
      name: 'Michael Sesay',
      position: 'Vice President',
      grade: 'Grade 12',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Focused on academic excellence and peer mentoring. Committed to creating opportunities for student leadership development.',
      achievements: [
        'Peer Tutoring Program Coordinator',
        'Academic Excellence Award',
        'Leadership Development Workshop Leader'
      ],
      term: '2023-2024',
    },
    {
      id: 3,
      name: 'Fatima Bangura',
      position: 'Secretary',
      grade: 'Grade 11',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      bio: 'Organized and detail-oriented. Ensures effective communication between student government and the student body.',
      achievements: [
        'Communication Excellence Award',
        'Event Planning Committee Head',
        'Student Newsletter Editor'
      ],
      term: '2023-2024',
    },
    {
      id: 4,
      name: 'Ibrahim Koroma',
      position: 'Treasurer',
      grade: 'Grade 11',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      bio: 'Financial responsibility and transparency advocate. Manages student government budget and fundraising initiatives.',
      achievements: [
        'Financial Management Excellence',
        'Fundraising Campaign Leader',
        'Budget Transparency Award'
      ],
      term: '2023-2024',
    },
  ];

  const initiatives: Initiative[] = [
    {
      id: 1,
      title: 'Mental Health Awareness Week',
      description: 'Organized a week-long campaign to promote mental health awareness and provide resources for students.',
      status: 'completed',
      impact: 'Increased awareness by 85%, established peer support network',
      date: 'October 2023',
      category: 'Health & Wellness',
    },
    {
      id: 2,
      title: 'Environmental Sustainability Program',
      description: 'Implemented school-wide recycling program and organized environmental awareness campaigns.',
      status: 'completed',
      impact: 'Reduced waste by 40%, established green initiatives',
      date: 'September 2023',
      category: 'Environment',
    },
    {
      id: 3,
      title: 'Peer Tutoring Network',
      description: 'Created a comprehensive peer tutoring system to support academic success across all grade levels.',
      status: 'in-progress',
      impact: 'Improved grades for 60+ students, enhanced peer relationships',
      date: 'Ongoing',
      category: 'Academic Support',
    },
    {
      id: 4,
      title: 'Student Wellness Center',
      description: 'Proposed establishment of a dedicated wellness center for student mental health and counseling services.',
      status: 'planned',
      impact: 'Enhanced student support services, improved mental health resources',
      date: 'Planned for 2024',
      category: 'Health & Wellness',
    },
    {
      id: 5,
      title: 'Cultural Diversity Celebration',
      description: 'Organized monthly cultural events to celebrate the diverse backgrounds of our student body.',
      status: 'in-progress',
      impact: 'Increased cultural awareness, strengthened community bonds',
      date: 'Monthly',
      category: 'Community Building',
    },
    {
      id: 6,
      title: 'Technology Integration Initiative',
      description: 'Advocating for improved technology resources and digital literacy programs for all students.',
      status: 'planned',
      impact: 'Enhanced learning opportunities, improved digital skills',
      date: 'Planned for 2024',
      category: 'Technology',
    },
  ];

  const elections: Election[] = [
    {
      id: 1,
      position: 'Student Body President',
      candidates: 3,
      votingDate: 'March 15, 2024',
      status: 'upcoming',
    },
    {
      id: 2,
      position: 'Vice President',
      candidates: 2,
      votingDate: 'March 15, 2024',
      status: 'upcoming',
    },
    {
      id: 3,
      position: 'Secretary',
      candidates: 4,
      votingDate: 'March 15, 2024',
      status: 'upcoming',
    },
    {
      id: 4,
      position: 'Treasurer',
      candidates: 2,
      votingDate: 'March 15, 2024',
      status: 'upcoming',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'completed': '#10b981',
      'in-progress': '#f59e0b',
      'planned': '#3b82f6',
      'upcoming': '#8b5cf6',
      'active': '#ef4444',
    };
    return colors[status] || '#64748b';
  };

  const getStatusIcon = (status: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'completed': <CheckCircle />,
      'in-progress': <Pending />,
      'planned': <Assignment />,
      'upcoming': <Event />,
      'active': <Campaign />,
    };
    return icons[status] || <Assignment />;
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
                Student Government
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
                Empowering student voices through democratic leadership and active participation in school governance.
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
              { number: '15+', label: 'Student Leaders', icon: <Groups /> },
              { number: '25+', label: 'Initiatives Launched', icon: <Campaign /> },
              { number: '95%', label: 'Student Participation', icon: <HowToVote /> },
              { number: '100%', label: 'Transparent Governance', icon: <Public /> },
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
              {['Leadership Team', 'Initiatives', 'Elections'].map((tab, index) => (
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

          {/* Leadership Team Tab */}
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
                  Current Leadership Team
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Meet the student leaders representing your voice
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {studentLeaders.map((leader, index) => (
                  <Grid item xs={12} md={6} key={leader.id}>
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
                              src={leader.image}
                              alt={leader.name}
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
                                {leader.name}
                              </Typography>
                              <Typography
                                variant="h6"
                                sx={{
                                  color: '#10b981',
                                  fontWeight: 600,
                                  mb: 1,
                                }}
                              >
                                {leader.position}
                              </Typography>
                              <Typography
                                variant="body2"
                                sx={{
                                  color: '#64748b',
                                }}
                              >
                                {leader.grade} • Term: {leader.term}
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
                            {leader.bio}
                          </Typography>

                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 2 }}>
                            Key Achievements:
                          </Typography>
                          <List dense>
                            {leader.achievements.map((achievement, idx) => (
                              <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                                <ListItemIcon sx={{ minWidth: 24 }}>
                                  <EmojiEvents sx={{ fontSize: 16, color: '#f59e0b' }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={
                                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                      {achievement}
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
            </Box>
          )}

          {/* Initiatives Tab */}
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
                  Student Government Initiatives
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Projects and programs led by student government
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {initiatives.map((initiative, index) => (
                  <Grid item xs={12} md={6} key={initiative.id}>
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
                            icon={getStatusIcon(initiative.status)}
                            label={initiative.status.replace('-', ' ')}
                            size="small"
                            sx={{
                              backgroundColor: `${getStatusColor(initiative.status)}20`,
                              color: getStatusColor(initiative.status),
                              fontWeight: 600,
                              textTransform: 'capitalize',
                            }}
                          />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {initiative.date}
                          </Typography>
                        </Box>
                        
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 2,
                          }}
                        >
                          {initiative.title}
                        </Typography>
                        
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {initiative.description}
                        </Typography>

                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                            Impact:
                          </Typography>
                          <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                            {initiative.impact}
                          </Typography>
                        </Box>

                        <Chip
                          label={initiative.category}
                          size="small"
                          sx={{
                            backgroundColor: '#f1f5f9',
                            color: '#64748b',
                            fontWeight: 500,
                          }}
                        />
                      </Paper>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Elections Tab */}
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
                  Upcoming Elections
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    color: '#64748b',
                    textAlign: 'center',
                    fontWeight: 400,
                  }}
                >
                  Student government elections for the 2024-2025 academic year
                </Typography>
              </Box>

              <Grid container spacing={4}>
                {elections.map((election, index) => (
                  <Grid item xs={12} md={6} key={election.id}>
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
                          <HowToVote sx={{ color: '#10b981', fontSize: 32 }} />
                          <Box>
                            <Typography
                              variant="h6"
                              sx={{
                                fontWeight: 700,
                                color: '#1e293b',
                              }}
                            >
                              {election.position}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#64748b',
                              }}
                            >
                              {election.candidates} candidate{election.candidates !== 1 ? 's' : ''}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Voting Date: {election.votingDate}
                                </Typography>
                              }
                            />
                          </ListItem>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Campaign sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Status: {election.status}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        <Button
                          variant="outlined"
                          size="small"
                          startIcon={<HowToVote />}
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
                          View Candidates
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
                Get Involved in Student Government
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
                Your voice matters! Join student government to make a difference in our school community.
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
                  startIcon={<Campaign />}
                  sx={{
                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                    px: { xs: 3, sm: 4 },
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: 2,
                    boxShadow: '0 4px 20px rgba(16, 185, 129, 0.3)',
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '280px', sm: 'none' },
                    '&:hover': {
                      boxShadow: '0 8px 30px rgba(16, 185, 129, 0.4)',
                    },
                  }}
                >
                  Run for Office
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<HowToVote />}
                  sx={{
                    borderColor: '#10b981',
                    color: '#10b981',
                    px: { xs: 3, sm: 4 },
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 600,
                    width: { xs: '100%', sm: 'auto' },
                    maxWidth: { xs: '280px', sm: 'none' },
                    '&:hover': {
                      borderColor: '#059669',
                      backgroundColor: 'rgba(16, 185, 129, 0.04)',
                    },
                  }}
                >
                  Vote in Elections
                </Button>
              </Box>
            </Box>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default GovernmentPage;

import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,

  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,

} from '@mui/material';
import {
  Search,
  Work,
  School,
  LocationOn,
  Email,
  LinkedIn,

  EmojiEvents,
  TrendingUp,
  Groups,

  Business,
  Science,
  LocalHospital,
  Engineering,
  AccountBalance,
  Computer,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../components/EnhancedNavigation';
import EnhancedFooter from '../components/EnhancedFooter';

interface AlumniProfile {
  id: number;
  name: string;
  graduationYear: string;
  currentPosition: string;
  company: string;
  location: string;
  field: string;
  image: string;
  achievements: string[];
  education: string;
  linkedin?: string;
  email?: string;
  featured?: boolean;
}

interface AlumniEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'reunion' | 'networking' | 'career' | 'social';
}

const AlumniPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedField, setSelectedField] = useState('all');

  const alumniProfiles: AlumniProfile[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      graduationYear: '2015',
      currentPosition: 'Medical Research Scientist',
      company: 'Johns Hopkins University',
      location: 'Baltimore, USA',
      field: 'Medicine',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      achievements: [
        'Nobel Prize in Medicine Nominee 2023',
        'Published 50+ research papers',
        'Founded medical startup in Sierra Leone'
      ],
      education: 'MD, PhD in Biomedical Sciences',
      linkedin: '#',
      email: 'sarah.johnson@example.com',
      featured: true,
    },
    {
      id: 2,
      name: 'Michael Sesay',
      graduationYear: '2012',
      currentPosition: 'Software Engineering Manager',
      company: 'Google',
      location: 'Mountain View, USA',
      field: 'Technology',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      achievements: [
        'Led development of Google Maps features',
        'Mentored 100+ junior developers',
        'Tech innovation award winner'
      ],
      education: 'BSc Computer Science, Stanford University',
      linkedin: '#',
      featured: true,
    },
    {
      id: 3,
      name: 'Dr. Fatima Bangura',
      graduationYear: '2018',
      currentPosition: 'Environmental Scientist',
      company: 'United Nations',
      location: 'Geneva, Switzerland',
      field: 'Science',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      achievements: [
        'UN Climate Change Expert',
        'Published research on West African ecosystems',
        'Environmental policy advisor'
      ],
      education: 'PhD in Environmental Science, Oxford University',
      linkedin: '#',
    },
    {
      id: 4,
      name: 'Ibrahim Koroma',
      graduationYear: '2010',
      currentPosition: 'Investment Banker',
      company: 'Goldman Sachs',
      location: 'London, UK',
      field: 'Finance',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      achievements: [
        'Managing Director at 32',
        'Led $2B+ in African investments',
        'Financial inclusion advocate'
      ],
      education: 'MBA, Harvard Business School',
      linkedin: '#',
    },
    {
      id: 5,
      name: 'Aminata Conteh',
      graduationYear: '2016',
      currentPosition: 'Human Rights Lawyer',
      company: 'Amnesty International',
      location: 'Dakar, Senegal',
      field: 'Law',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      achievements: [
        'Defended 200+ human rights cases',
        'UN Human Rights Award recipient',
        'Founded legal aid clinic in Freetown'
      ],
      education: 'LLB, LLM in International Law',
      linkedin: '#',
    },
    {
      id: 6,
      name: 'David Kamara',
      graduationYear: '2014',
      currentPosition: 'Civil Engineer',
      company: 'AECOM',
      location: 'Dubai, UAE',
      field: 'Engineering',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      achievements: [
        'Led major infrastructure projects',
        'Engineering excellence award',
        'Mentored young engineers in Sierra Leone'
      ],
      education: 'BEng Civil Engineering, Imperial College London',
      linkedin: '#',
    },
  ];

  const alumniEvents: AlumniEvent[] = [
    {
      id: 1,
      title: 'Annual Alumni Reunion 2024',
      date: 'March 15, 2024',
      location: 'Freetown, Sierra Leone',
      description: 'Join us for our annual alumni reunion featuring networking, campus tours, and career discussions.',
      type: 'reunion',
    },
    {
      id: 2,
      title: 'Tech Industry Networking Event',
      date: 'April 20, 2024',
      location: 'San Francisco, USA',
      description: 'Connect with fellow alumni in the technology sector and explore career opportunities.',
      type: 'networking',
    },
    {
      id: 3,
      title: 'Medical Professionals Symposium',
      date: 'May 10, 2024',
      location: 'London, UK',
      description: 'Healthcare professionals discuss innovations in medical research and practice.',
      type: 'career',
    },
    {
      id: 4,
      title: 'Alumni Sports Day',
      date: 'June 5, 2024',
      location: 'Wamagriso School Campus',
      description: 'Friendly competition and sports activities for alumni and current students.',
      type: 'social',
    },
  ];

  const fields = ['all', 'Medicine', 'Technology', 'Science', 'Finance', 'Law', 'Engineering'];

  const getFieldIcon = (field: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Medicine': <LocalHospital />,
      'Technology': <Computer />,
      'Science': <Science />,
      'Finance': <AccountBalance />,
      'Law': <Business />,
      'Engineering': <Engineering />,
    };
    return icons[field] || <Work />;
  };

  const getFieldColor = (field: string) => {
    const colors: { [key: string]: string } = {
      'Medicine': '#ef4444',
      'Technology': '#3b82f6',
      'Science': '#10b981',
      'Finance': '#f59e0b',
      'Law': '#8b5cf6',
      'Engineering': '#06b6d4',
    };
    return colors[field] || '#64748b';
  };

  const getEventTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'reunion': '#10b981',
      'networking': '#3b82f6',
      'career': '#f59e0b',
      'social': '#8b5cf6',
    };
    return colors[type] || '#64748b';
  };

  const filteredAlumni = alumniProfiles.filter(alumni => {
    const matchesSearch = alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.currentPosition.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alumni.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesField = selectedField === 'all' || alumni.field === selectedField;
    return matchesSearch && matchesField;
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
                Alumni Network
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
                Celebrating the achievements of our graduates and building lasting connections across the globe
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
              { number: '2,500+', label: 'Alumni Worldwide', icon: <Groups /> },
              { number: '45+', label: 'Countries Represented', icon: <LocationOn /> },
              { number: '95%', label: 'University Placement', icon: <School /> },
              { number: '150+', label: 'Industry Leaders', icon: <TrendingUp /> },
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
            <Tabs
              value={activeTab}
              onChange={(e, v) => setActiveTab(v)}
              centered
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '1rem',
                  minWidth: 120,
                },
                '& .Mui-selected': {
                  color: '#10b981',
                },
                '& .MuiTabs-indicator': {
                  backgroundColor: '#10b981',
                  height: 3,
                },
              }}
            >
              <Tab label="Alumni Directory" />
              <Tab label="Events" />
              <Tab label="Success Stories" />
            </Tabs>
          </Box>

          {/* Alumni Directory Tab */}
          {activeTab === 0 && (
            <Box>
              {/* Search and Filter */}
              <Box sx={{ mb: 6 }}>
                <Grid container spacing={3} alignItems="center">
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      placeholder="Search alumni by name, position, or company..."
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
                    <TextField
                      select
                      fullWidth
                      label="Field"
                      value={selectedField}
                      onChange={(e) => setSelectedField(e.target.value)}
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
                      {fields.map((field) => (
                        <option key={field} value={field}>
                          {field === 'all' ? 'All Fields' : field}
                        </option>
                      ))}
                    </TextField>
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
                        {filteredAlumni.length} alumni found
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>

              {/* Alumni Grid */}
              <Grid container spacing={{ xs: 4, md: 3 }}>
                {filteredAlumni.map((alumni, index) => (
                  <Grid item xs={12} md={alumni.featured ? 12 : 6} key={alumni.id}>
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
                          display: 'flex',
                          flexDirection: { xs: 'column', md: alumni.featured ? 'row' : 'column' },
                          borderRadius: 3,
                          overflow: 'hidden',
                          border: '1px solid #e2e8f0',
                          backgroundColor: 'white',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                            borderColor: '#10b981',
                          },
                        }}
                      >
                        <CardMedia
                          component="img"
                          height={alumni.featured ? 300 : 200}
                          image={alumni.image}
                          alt={alumni.name}
                          sx={{ 
                            objectFit: 'cover',
                            width: { xs: '100%', md: alumni.featured ? '40%' : '100%' },
                          }}
                        />
                        <CardContent sx={{ 
                          flexGrow: 1, 
                          p: 4,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}>
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                              <Chip
                                icon={getFieldIcon(alumni.field)}
                                label={alumni.field}
                                size="small"
                                sx={{
                                  backgroundColor: `${getFieldColor(alumni.field)}20`,
                                  color: getFieldColor(alumni.field),
                                  fontWeight: 600,
                                }}
                              />
                              <Typography variant="caption" sx={{ color: '#64748b' }}>
                                Class of {alumni.graduationYear}
                              </Typography>
                            </Box>
                            <Typography
                              variant={alumni.featured ? 'h4' : 'h6'}
                              sx={{
                                fontWeight: 700,
                                color: '#1e293b',
                                mb: 1,
                                lineHeight: 1.3,
                                fontSize: alumni.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                              }}
                            >
                              {alumni.name}
                            </Typography>
                            <Typography
                              variant="h6"
                              sx={{
                                color: '#10b981',
                                fontWeight: 600,
                                mb: 1,
                                fontSize: alumni.featured ? '1.25rem' : '1rem',
                              }}
                            >
                              {alumni.currentPosition}
                            </Typography>
                            <Typography
                              variant="body1"
                              sx={{
                                color: '#64748b',
                                mb: 2,
                                fontWeight: 500,
                              }}
                            >
                              {alumni.company} • {alumni.location}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#64748b',
                                mb: 2,
                                fontStyle: 'italic',
                              }}
                            >
                              {alumni.education}
                            </Typography>
                            {alumni.achievements.length > 0 && (
                              <List dense>
                                {alumni.achievements.slice(0, alumni.featured ? 3 : 2).map((achievement, idx) => (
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
                            )}
                          </Box>
                          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                            {alumni.linkedin && (
                              <Button
                                size="small"
                                startIcon={<LinkedIn />}
                                sx={{
                                  color: '#0077b5',
                                  textTransform: 'none',
                                  fontSize: '0.875rem',
                                }}
                              >
                                LinkedIn
                              </Button>
                            )}
                            {alumni.email && (
                              <Button
                                size="small"
                                startIcon={<Email />}
                                sx={{
                                  color: '#10b981',
                                  textTransform: 'none',
                                  fontSize: '0.875rem',
                                }}
                              >
                                Contact
                              </Button>
                            )}
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Events Tab */}
          {activeTab === 1 && (
            <Grid container spacing={4}>
              {alumniEvents.map((event, index) => (
                <Grid item xs={12} md={6} key={event.id}>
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
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                        <Chip
                          label={event.type}
                          size="small"
                          sx={{
                            backgroundColor: `${getEventTypeColor(event.type)}20`,
                            color: getEventTypeColor(event.type),
                            fontWeight: 600,
                            textTransform: 'capitalize',
                          }}
                        />
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                          {event.date}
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
                        {event.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#64748b',
                          mb: 2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                        }}
                      >
                        <LocationOn sx={{ fontSize: 16 }} />
                        {event.location}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                          mb: 3,
                        }}
                      >
                        {event.description}
                      </Typography>
                      <Button
                        variant="outlined"
                        size="small"
                        sx={{
                          borderColor: '#10b981',
                          color: '#10b981',
                          textTransform: 'none',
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
          )}

          {/* Success Stories Tab */}
          {activeTab === 2 && (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h4" sx={{ color: '#64748b', mb: 3 }}>
                Success Stories Coming Soon
              </Typography>
              <Typography variant="body1" sx={{ color: '#94a3b8' }}>
                We're collecting inspiring stories from our alumni. Check back soon!
              </Typography>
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
                Join Our Alumni Network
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
                Stay connected with your alma mater and fellow graduates. Share your success stories and inspire the next generation.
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
                  startIcon={<Email />}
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
                  Update Your Profile
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Groups />}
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
                  Join Alumni Events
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

export default AlumniPage;

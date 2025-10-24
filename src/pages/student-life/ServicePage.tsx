import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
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

  Paper,
} from '@mui/material';
import {
  Search,
  FilterList,
  VolunteerActivism,
  Nature,
  School,
  LocalHospital,
  FoodBank,



  Schedule,
  LocationOn,
  Person,
  Groups,
  TrendingUp,
  Public,
  Handshake,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface ServiceProject {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  volunteers: number;
  coordinator: string;
  schedule: string;
  location: string;
  impact: string[];
  featured?: boolean;
}

interface ServiceEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'volunteer' | 'fundraiser' | 'awareness' | 'community';
  participants: number;
}

const ServicePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const serviceProjects: ServiceProject[] = [
    {
      id: 1,
      name: 'Environmental Cleanup Initiative',
      category: 'Environment',
      description: 'Regular beach and community cleanup drives to promote environmental sustainability.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      volunteers: 50,
      coordinator: 'Ms. Sarah Johnson',
      schedule: 'First Saturday of each month',
      location: 'Various locations in Freetown',
      impact: [
        'Collected 500+ kg of waste',
        'Educated 200+ community members',
        'Established recycling program'
      ],
      featured: true,
    },
    {
      id: 2,
      name: 'Tutoring for Underprivileged Children',
      category: 'Education',
      description: 'Provide free tutoring and educational support to children from disadvantaged backgrounds.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      volunteers: 35,
      coordinator: 'Mr. Michael Sesay',
      schedule: 'Every Saturday 9:00 AM - 12:00 PM',
      location: 'Community Learning Center',
      impact: [
        'Helped 100+ children improve grades',
        'Provided 500+ hours of tutoring',
        'Distributed educational materials'
      ],
      featured: true,
    },
    {
      id: 3,
      name: 'Elderly Care Program',
      category: 'Community',
      description: 'Visit and assist elderly community members with daily tasks and companionship.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      volunteers: 25,
      coordinator: 'Ms. Fatima Bangura',
      schedule: 'Every Sunday 2:00 PM - 4:00 PM',
      location: 'Local Senior Center',
      impact: [
        'Served 50+ elderly residents',
        'Provided companionship and support',
        'Organized social activities'
      ],
    },
    {
      id: 4,
      name: 'Food Drive Campaign',
      category: 'Hunger Relief',
      description: 'Collect and distribute food to families in need throughout the community.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      volunteers: 40,
      coordinator: 'Mr. David Kamara',
      schedule: 'Monthly food collection drives',
      location: 'School and community centers',
      impact: [
        'Distributed 1000+ meals',
        'Supported 200+ families',
        'Raised awareness about hunger'
      ],
    },
    {
      id: 5,
      name: 'Health Awareness Campaign',
      category: 'Health',
      description: 'Promote health awareness and provide basic health education to community members.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      volunteers: 30,
      coordinator: 'Dr. Ibrahim Koroma',
      schedule: 'Bi-weekly health workshops',
      location: 'Community health centers',
      impact: [
        'Educated 300+ community members',
        'Distributed health materials',
        'Organized health screenings'
      ],
    },
    {
      id: 6,
      name: 'School Supply Drive',
      category: 'Education',
      description: 'Collect and distribute school supplies to children who cannot afford them.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      volunteers: 20,
      coordinator: 'Ms. Aminata Conteh',
      schedule: 'Before each school term',
      location: 'Local schools and communities',
      impact: [
        'Provided supplies to 150+ students',
        'Ensured equal access to education',
        'Motivated students to stay in school'
      ],
    },
  ];

  const serviceEvents: ServiceEvent[] = [
    {
      id: 1,
      title: 'Annual Community Service Day',
      date: 'March 30, 2024',
      location: 'Various locations',
      description: 'A day dedicated to community service with multiple projects across the city.',
      type: 'volunteer',
      participants: 200,
    },
    {
      id: 2,
      title: 'Environmental Awareness Fundraiser',
      date: 'April 20, 2024',
      location: 'School Auditorium',
      description: 'Fundraising event to support environmental conservation projects.',
      type: 'fundraiser',
      participants: 150,
    },
    {
      id: 3,
      title: 'Health Fair for Community',
      date: 'May 15, 2024',
      location: 'Community Center',
      description: 'Free health screenings and health education for community members.',
      type: 'awareness',
      participants: 100,
    },
    {
      id: 4,
      title: 'Community Garden Project',
      date: 'June 1, 2024',
      location: 'Local Park',
      description: 'Establishing a community garden to promote sustainable living.',
      type: 'community',
      participants: 75,
    },
  ];

  const categories = ['all', 'Environment', 'Education', 'Community', 'Hunger Relief', 'Health'];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Environment': <Nature />,
      'Education': <School />,
      'Community': <Public />,
      'Hunger Relief': <FoodBank />,
      'Health': <LocalHospital />,
    };
    return icons[category] || <VolunteerActivism />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Environment': '#10b981',
      'Education': '#3b82f6',
      'Community': '#8b5cf6',
      'Hunger Relief': '#f59e0b',
      'Health': '#ef4444',
    };
    return colors[category] || '#64748b';
  };

  const getEventTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'volunteer': '#10b981',
      'fundraiser': '#3b82f6',
      'awareness': '#f59e0b',
      'community': '#8b5cf6',
    };
    return colors[type] || '#64748b';
  };

  const filteredProjects = serviceProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
                Community Service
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
                Making a difference in our community through service, compassion, and social responsibility.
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
              { number: '15+', label: 'Service Projects', icon: <VolunteerActivism /> },
              { number: '300+', label: 'Student Volunteers', icon: <Groups /> },
              { number: '2,000+', label: 'Hours Served', icon: <Schedule /> },
              { number: '1,500+', label: 'Lives Impacted', icon: <TrendingUp /> },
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

      {/* Search and Filter Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4 }}>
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
              Our Service Projects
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
              Join our ongoing community service initiatives and make a positive impact
            </Typography>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search projects by name or description..."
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
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  label="Category"
                  onChange={(e) => setSelectedCategory(e.target.value)}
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
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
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
                  {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} found
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Projects Grid */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 3 }}>
            {filteredProjects.map((project, index) => (
              <Grid item xs={12} md={project.featured ? 12 : 6} key={project.id}>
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
                      flexDirection: { xs: 'column', md: project.featured ? 'row' : 'column' },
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
                      height={project.featured ? 300 : 200}
                      image={project.image}
                      alt={project.name}
                      sx={{ 
                        objectFit: 'cover',
                        width: { xs: '100%', md: project.featured ? '40%' : '100%' },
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
                            icon={getCategoryIcon(project.category)}
                            label={project.category}
                            size="small"
                            sx={{
                              backgroundColor: `${getCategoryColor(project.category)}20`,
                              color: getCategoryColor(project.category),
                              fontWeight: 600,
                            }}
                          />
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Groups sx={{ fontSize: 16, color: '#64748b' }} />
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              {project.volunteers} volunteers
                            </Typography>
                          </Box>
                        </Box>
                        <Typography
                          variant={project.featured ? 'h4' : 'h6'}
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 2,
                            lineHeight: 1.3,
                            fontSize: project.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                          }}
                        >
                          {project.name}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {project.description}
                        </Typography>
                        
                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {project.schedule}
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
                                  {project.location}
                                </Typography>
                              }
                            />
                          </ListItem>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Person sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  Coordinator: {project.coordinator}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        {project.impact.length > 0 && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                              Impact Achieved:
                            </Typography>
                            <List dense>
                              {project.impact.slice(0, project.featured ? 3 : 2).map((impact, idx) => (
                                <ListItem key={idx} sx={{ py: 0.5, px: 0 }}>
                                  <ListItemIcon sx={{ minWidth: 24 }}>
                                    <TrendingUp sx={{ fontSize: 16, color: '#10b981' }} />
                                  </ListItemIcon>
                                  <ListItemText
                                    primary={
                                      <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                        {impact}
                                      </Typography>
                                    }
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </Box>
                        )}
                      </Box>
                      <CardActions sx={{ px: 0, pb: 0, pt: 2 }}>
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
                          Volunteer Now
                        </Button>
                      </CardActions>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Events Section */}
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
              Upcoming Service Events
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Join us for these special community service events
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {serviceEvents.map((event, index) => (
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
                      variant="body2"
                      sx={{
                        color: '#64748b',
                        mb: 2,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <Groups sx={{ fontSize: 16 }} />
                      {event.participants} participants expected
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
                      Register to Participate
                    </Button>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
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
                Make a Difference Today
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
                Join our community service programs and help create positive change in our community. Every act of service matters.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<Handshake />}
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
                Start Volunteering
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default ServicePage;

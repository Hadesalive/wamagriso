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
} from '@mui/material';
import {
  Search,
  FilterList,
  Groups,
  Sports,

  Science,
  Language,

  Palette,

  Business,

  Public,
  School,
  EmojiEvents,
  Schedule,
  LocationOn,
  Person,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Club {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  members: number;
  meetingDay: string;
  meetingTime: string;
  location: string;
  advisor: string;
  achievements: string[];
  featured?: boolean;
}

const ClubsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const clubs: Club[] = [
    {
      id: 1,
      name: 'Debate Society',
      category: 'Academic',
      description: 'Develop critical thinking and public speaking skills through competitive debating.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      members: 45,
      meetingDay: 'Tuesday',
      meetingTime: '3:30 PM',
      location: 'Library Conference Room',
      advisor: 'Ms. Sarah Johnson',
      achievements: [
        'National Debate Champions 2023',
        'Regional Tournament Winners',
        'Public Speaking Excellence Award'
      ],
      featured: true,
    },
    {
      id: 2,
      name: 'Robotics Club',
      category: 'STEM',
      description: 'Build robots, learn programming, and compete in robotics competitions.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      members: 32,
      meetingDay: 'Thursday',
      meetingTime: '4:00 PM',
      location: 'STEM Lab',
      advisor: 'Mr. David Kamara',
      achievements: [
        'First Place in National Robotics Competition',
        'Innovation Award Winner',
        'STEM Excellence Recognition'
      ],
      featured: true,
    },
    {
      id: 3,
      name: 'Music Ensemble',
      category: 'Arts',
      description: 'Join our school choir and instrumental groups for performances and competitions.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      members: 28,
      meetingDay: 'Monday',
      meetingTime: '3:00 PM',
      location: 'Music Room',
      advisor: 'Mrs. Fatima Bangura',
      achievements: [
        'Cultural Festival Winners',
        'Regional Music Competition Finalists',
        'Community Performance Recognition'
      ],
    },
    {
      id: 4,
      name: 'Environmental Club',
      category: 'Service',
      description: 'Promote environmental awareness and sustainability in our school and community.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      members: 38,
      meetingDay: 'Wednesday',
      meetingTime: '3:45 PM',
      location: 'Science Lab',
      advisor: 'Dr. Ibrahim Koroma',
      achievements: [
        'Green School Certification',
        'Community Clean-up Leader',
        'Environmental Awareness Award'
      ],
    },
    {
      id: 5,
      name: 'Basketball Team',
      category: 'Sports',
      description: 'Competitive basketball team with regular training and tournament participation.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      members: 15,
      meetingDay: 'Daily',
      meetingTime: '4:30 PM',
      location: 'Gymnasium',
      advisor: 'Coach Michael Sesay',
      achievements: [
        'Regional Champions 2023',
        'Undefeated Season',
        'Sportsmanship Award'
      ],
    },
    {
      id: 6,
      name: 'Art Society',
      category: 'Arts',
      description: 'Explore various art forms including painting, sculpture, and digital art.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      members: 25,
      meetingDay: 'Friday',
      meetingTime: '3:15 PM',
      location: 'Art Studio',
      advisor: 'Ms. Aminata Conteh',
      achievements: [
        'Student Art Exhibition',
        'Regional Art Competition Winners',
        'Creative Excellence Award'
      ],
    },
    {
      id: 7,
      name: 'French Club',
      category: 'Language',
      description: 'Practice French language skills and learn about Francophone cultures.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      members: 20,
      meetingDay: 'Tuesday',
      meetingTime: '3:45 PM',
      location: 'Language Lab',
      advisor: 'Mme. Marie Dubois',
      achievements: [
        'French Language Proficiency Award',
        'Cultural Exchange Program',
        'International Recognition'
      ],
    },
    {
      id: 8,
      name: 'Entrepreneurship Club',
      category: 'Business',
      description: 'Learn business skills and develop entrepreneurial thinking through projects.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      members: 18,
      meetingDay: 'Thursday',
      meetingTime: '3:30 PM',
      location: 'Business Studies Room',
      advisor: 'Mr. Samuel Bangura',
      achievements: [
        'Startup Pitch Competition Winners',
        'Business Innovation Award',
        'Young Entrepreneur Recognition'
      ],
    },
  ];

  const categories = ['all', 'Academic', 'STEM', 'Arts', 'Service', 'Sports', 'Language', 'Business'];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Academic': <School />,
      'STEM': <Science />,
      'Arts': <Palette />,
      'Service': <Public />,
      'Sports': <Sports />,
      'Language': <Language />,
      'Business': <Business />,
    };
    return icons[category] || <Groups />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Academic': '#3b82f6',
      'STEM': '#10b981',
      'Arts': '#8b5cf6',
      'Service': '#f59e0b',
      'Sports': '#ef4444',
      'Language': '#06b6d4',
      'Business': '#84cc16',
    };
    return colors[category] || '#64748b';
  };

  const filteredClubs = clubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         club.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || club.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box sx={{ 
        py: { xs: 10, md: 16 }, 
        bgcolor: 'background.default',
        backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.6) 100%), url(https://images.unsplash.com/photo-1519455953755-af066f52f1ea?q=80&w=1600&auto=format&fit=crop)',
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
                Clubs & Societies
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
                Join our vibrant community of 30+ active clubs and societies. Discover your passions, develop new skills, and make lasting friendships.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Search and Filter Section */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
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
              Find Your Club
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
              Search and filter through our diverse range of clubs and societies
            </Typography>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search clubs by name or description..."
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
                  {filteredClubs.length} club{filteredClubs.length !== 1 ? 's' : ''} found
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Clubs Grid */}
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
              Our Clubs
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Explore our diverse range of clubs and find your perfect fit
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 4, md: 3 }}>
            {filteredClubs.map((club, index) => (
              <Grid item xs={12} md={club.featured ? 12 : 6} key={club.id}>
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
                      flexDirection: { xs: 'column', md: club.featured ? 'row' : 'column' },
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
                      height={club.featured ? 300 : 200}
                      image={club.image}
                      alt={club.name}
                      sx={{ 
                        objectFit: 'cover',
                        width: { xs: '100%', md: club.featured ? '40%' : '100%' },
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
                            icon={getCategoryIcon(club.category)}
                            label={club.category}
                            size="small"
                            sx={{
                              backgroundColor: `${getCategoryColor(club.category)}20`,
                              color: getCategoryColor(club.category),
                              fontWeight: 600,
                            }}
                          />
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Groups sx={{ fontSize: 16, color: '#64748b' }} />
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              {club.members} members
                            </Typography>
                          </Box>
                        </Box>
                        <Typography
                          variant={club.featured ? 'h4' : 'h6'}
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 2,
                            lineHeight: 1.3,
                            fontSize: club.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                          }}
                        >
                          {club.name}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {club.description}
                        </Typography>
                        
                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {club.meetingDay}s at {club.meetingTime}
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
                                  {club.location}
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
                                  Advisor: {club.advisor}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        {club.achievements.length > 0 && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                              Recent Achievements:
                            </Typography>
                            <List dense>
                              {club.achievements.slice(0, club.featured ? 3 : 2).map((achievement, idx) => (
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
                          Join Club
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
                Don't See Your Interest?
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
                Start your own club! We encourage students to create new clubs based on their interests and passions.
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<Groups />}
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
                Start a New Club
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default ClubsPage;

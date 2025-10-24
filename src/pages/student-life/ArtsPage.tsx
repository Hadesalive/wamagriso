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
  Palette,
  MusicNote,
  TheaterComedy,
  Brush,
  Movie,
  EmojiEvents,
  Schedule,
  LocationOn,
  Person,
  Groups,
  TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface ArtProgram {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  participants: number;
  instructor: string;
  schedule: string;
  location: string;
  achievements: string[];
  featured?: boolean;
}

interface ArtEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  description: string;
  type: 'exhibition' | 'performance' | 'competition' | 'workshop';
}

const ArtsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const artPrograms: ArtProgram[] = [
    {
      id: 1,
      name: 'Visual Arts Studio',
      category: 'Visual Arts',
      description: 'Explore painting, drawing, sculpture, and digital art in our state-of-the-art studio.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      participants: 25,
      instructor: 'Ms. Aminata Conteh',
      schedule: 'Monday, Wednesday 3:30 PM',
      location: 'Art Studio',
      achievements: [
        'Student Art Exhibition Winners',
        'Regional Art Competition Champions',
        'Creative Excellence Award'
      ],
      featured: true,
    },
    {
      id: 2,
      name: 'School Choir',
      category: 'Music',
      description: 'Join our award-winning choir for performances, competitions, and cultural celebrations.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      participants: 40,
      instructor: 'Mrs. Fatima Bangura',
      schedule: 'Tuesday, Thursday 3:00 PM',
      location: 'Music Room',
      achievements: [
        'National Choir Competition Finalists',
        'Cultural Festival Winners',
        'Community Performance Recognition'
      ],
      featured: true,
    },
    {
      id: 3,
      name: 'Drama Club',
      category: 'Theater',
      description: 'Develop acting skills, stage presence, and theatrical production through performances.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      participants: 30,
      instructor: 'Mr. David Kamara',
      schedule: 'Monday, Friday 4:00 PM',
      location: 'Theater',
      achievements: [
        'Regional Drama Festival Winners',
        'Best Performance Award',
        'Theatrical Excellence Recognition'
      ],
    },
    {
      id: 4,
      name: 'Photography Club',
      category: 'Visual Arts',
      description: 'Learn digital and film photography techniques, composition, and photo editing.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      participants: 20,
      instructor: 'Ms. Sarah Johnson',
      schedule: 'Wednesday 3:45 PM',
      location: 'Media Lab',
      achievements: [
        'Student Photography Exhibition',
        'Photo Competition Winners',
        'Visual Storytelling Award'
      ],
    },
    {
      id: 5,
      name: 'Dance Ensemble',
      category: 'Dance',
      description: 'Explore various dance styles including traditional, contemporary, and modern dance.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      participants: 35,
      instructor: 'Ms. Marie Dubois',
      schedule: 'Tuesday, Thursday 4:15 PM',
      location: 'Dance Studio',
      achievements: [
        'Cultural Dance Festival Winners',
        'Choreography Excellence Award',
        'Community Performance Recognition'
      ],
    },
    {
      id: 6,
      name: 'Film Production Club',
      category: 'Media',
      description: 'Create short films, documentaries, and multimedia projects using professional equipment.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      participants: 18,
      instructor: 'Mr. Ibrahim Koroma',
      schedule: 'Friday 3:30 PM',
      location: 'Media Production Studio',
      achievements: [
        'Student Film Festival Winners',
        'Best Documentary Award',
        'Cinematic Excellence Recognition'
      ],
    },
  ];

  const artEvents: ArtEvent[] = [
    {
      id: 1,
      title: 'Annual Art Exhibition',
      date: 'March 20, 2024',
      location: 'School Gallery',
      description: 'Showcase of student artwork including paintings, sculptures, and digital art.',
      type: 'exhibition',
    },
    {
      id: 2,
      title: 'Spring Concert',
      date: 'April 15, 2024',
      location: 'Main Auditorium',
      description: 'Musical performances by choir, orchestra, and solo artists.',
      type: 'performance',
    },
    {
      id: 3,
      title: 'Drama Festival',
      date: 'May 10, 2024',
      location: 'Theater',
      description: 'Student-written and performed plays with awards ceremony.',
      type: 'competition',
    },
    {
      id: 4,
      title: 'Photography Workshop',
      date: 'March 25, 2024',
      location: 'Media Lab',
      description: 'Professional photography techniques and digital editing workshop.',
      type: 'workshop',
    },
  ];

  const categories = ['all', 'Visual Arts', 'Music', 'Theater', 'Dance', 'Media'];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Visual Arts': <Palette />,
      'Music': <MusicNote />,
      'Theater': <TheaterComedy />,
      'Dance': <MusicNote />,
      'Media': <Movie />,
    };
    return icons[category] || <Brush />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Visual Arts': '#8b5cf6',
      'Music': '#3b82f6',
      'Theater': '#ef4444',
      'Dance': '#f59e0b',
      'Media': '#10b981',
    };
    return colors[category] || '#64748b';
  };

  const getEventTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      'exhibition': '#8b5cf6',
      'performance': '#3b82f6',
      'competition': '#ef4444',
      'workshop': '#10b981',
    };
    return colors[type] || '#64748b';
  };

  const filteredPrograms = artPrograms.filter(program => {
    const matchesSearch = program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         program.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || program.category === selectedCategory;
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
                Arts & Culture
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
                Unleash your creativity through our diverse arts programs. From visual arts to performing arts, discover your artistic passion.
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
              { number: '15+', label: 'Arts Programs', icon: <Palette /> },
              { number: '200+', label: 'Student Artists', icon: <Groups /> },
              { number: '25+', label: 'Annual Events', icon: <EmojiEvents /> },
              { number: '95%', label: 'Participation Rate', icon: <TrendingUp /> },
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
              Our Arts Programs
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
              Explore our comprehensive range of arts and cultural programs
            </Typography>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search programs by name or description..."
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
                  {filteredPrograms.length} program{filteredPrograms.length !== 1 ? 's' : ''} found
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Programs Grid */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 3 }}>
            {filteredPrograms.map((program, index) => (
              <Grid item xs={12} md={program.featured ? 12 : 6} key={program.id}>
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
                      flexDirection: { xs: 'column', md: program.featured ? 'row' : 'column' },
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
                      height={program.featured ? 300 : 200}
                      image={program.image}
                      alt={program.name}
                      sx={{ 
                        objectFit: 'cover',
                        width: { xs: '100%', md: program.featured ? '40%' : '100%' },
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
                            icon={getCategoryIcon(program.category)}
                            label={program.category}
                            size="small"
                            sx={{
                              backgroundColor: `${getCategoryColor(program.category)}20`,
                              color: getCategoryColor(program.category),
                              fontWeight: 600,
                            }}
                          />
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Groups sx={{ fontSize: 16, color: '#64748b' }} />
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              {program.participants} participants
                            </Typography>
                          </Box>
                        </Box>
                        <Typography
                          variant={program.featured ? 'h4' : 'h6'}
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 2,
                            lineHeight: 1.3,
                            fontSize: program.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                          }}
                        >
                          {program.name}
                        </Typography>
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
                        
                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {program.schedule}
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
                                  {program.location}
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
                                  Instructor: {program.instructor}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        {program.achievements.length > 0 && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                              Recent Achievements:
                            </Typography>
                            <List dense>
                              {program.achievements.slice(0, program.featured ? 3 : 2).map((achievement, idx) => (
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
                          Join Program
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
              Upcoming Arts Events
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Don't miss our exciting arts and cultural events
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {artEvents.map((event, index) => (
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
                Express Your Creativity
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
                Join our vibrant arts community and discover your creative potential. No experience necessary!
              </Typography>
              <Button
                variant="contained"
                size="large"
                startIcon={<Palette />}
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
                Join Arts Program
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default ArtsPage;

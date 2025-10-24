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
  Sports,
  EmojiEvents,
  Schedule,
  LocationOn,
  Person,
  TrendingUp,
  Groups,

  DirectionsRun,
  SportsBasketball,
  SportsSoccer,
  SportsTennis,
  Pool,
  SportsVolleyball,

  TrackChanges,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface Sport {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  players: number;
  season: string;
  coach: string;
  achievements: string[];
  schedule: string;
  location: string;
  featured?: boolean;
}

interface Team {
  id: number;
  sport: string;
  level: string;
  record: string;
  nextGame: string;
  coach: string;
  captain: string;
}

const SportsPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const sports: Sport[] = [
    {
      id: 1,
      name: 'Basketball',
      category: 'Team Sports',
      description: 'Competitive basketball with regular training, tournaments, and championship participation.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      players: 15,
      season: 'Year Round',
      coach: 'Coach Michael Sesay',
      achievements: [
        'Regional Champions 2023',
        'Undefeated Season',
        'Sportsmanship Award'
      ],
      schedule: 'Daily 4:30 PM',
      location: 'Main Gymnasium',
      featured: true,
    },
    {
      id: 2,
      name: 'Football (Soccer)',
      category: 'Team Sports',
      description: 'Premier football program with professional coaching and competitive league participation.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      players: 22,
      season: 'September - May',
      coach: 'Coach David Kamara',
      achievements: [
        'National Tournament Finalists',
        'League Champions 2022',
        'Fair Play Award'
      ],
      schedule: 'Monday, Wednesday, Friday 4:00 PM',
      location: 'Football Field',
      featured: true,
    },
    {
      id: 3,
      name: 'Track & Field',
      category: 'Individual Sports',
      description: 'Comprehensive track and field program covering sprints, distance, and field events.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      players: 35,
      season: 'March - July',
      coach: 'Coach Sarah Johnson',
      achievements: [
        'National Records Holder',
        'Regional Championship Winners',
        'Athletic Excellence Award'
      ],
      schedule: 'Tuesday, Thursday 3:30 PM',
      location: 'Track & Field Complex',
    },
    {
      id: 4,
      name: 'Swimming',
      category: 'Aquatic Sports',
      description: 'Competitive swimming program with state-of-the-art facilities and professional coaching.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      players: 20,
      season: 'Year Round',
      coach: 'Coach Fatima Bangura',
      achievements: [
        'National Swimming Champions',
        'Pool Records Set',
        'Water Safety Excellence'
      ],
      schedule: 'Monday, Wednesday, Friday 5:00 PM',
      location: 'Olympic-Size Pool',
    },
    {
      id: 5,
      name: 'Tennis',
      category: 'Racquet Sports',
      description: 'Tennis program for all skill levels with professional instruction and tournament play.',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      players: 18,
      season: 'Year Round',
      coach: 'Coach Ibrahim Koroma',
      achievements: [
        'Regional Tournament Winners',
        'Individual Championship Titles',
        'Tennis Excellence Award'
      ],
      schedule: 'Tuesday, Thursday 4:15 PM',
      location: 'Tennis Courts',
    },
    {
      id: 6,
      name: 'Volleyball',
      category: 'Team Sports',
      description: 'Competitive volleyball with both indoor and beach volleyball programs.',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      players: 12,
      season: 'October - March',
      coach: 'Coach Aminata Conteh',
      achievements: [
        'Regional Volleyball Champions',
        'Beach Volleyball Winners',
        'Team Spirit Award'
      ],
      schedule: 'Monday, Wednesday 4:00 PM',
      location: 'Volleyball Court',
    },
  ];

  const teams: Team[] = [
    { id: 1, sport: 'Basketball', level: 'Varsity', record: '15-0', nextGame: 'March 15 vs. Central High', coach: 'Coach Michael Sesay', captain: 'John Doe' },
    { id: 2, sport: 'Football', level: 'Varsity', record: '12-2', nextGame: 'March 18 vs. Eastern Academy', coach: 'Coach David Kamara', captain: 'Jane Smith' },
    { id: 3, sport: 'Track & Field', level: 'Varsity', record: 'Regional Champions', nextGame: 'March 20 - Regional Meet', coach: 'Coach Sarah Johnson', captain: 'Mike Johnson' },
    { id: 4, sport: 'Swimming', level: 'Varsity', record: '8-1', nextGame: 'March 22 - Swimming Gala', coach: 'Coach Fatima Bangura', captain: 'Sarah Wilson' },
  ];

  const categories = ['all', 'Team Sports', 'Individual Sports', 'Aquatic Sports', 'Racquet Sports'];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Team Sports': <Groups />,
      'Individual Sports': <DirectionsRun />,
      'Aquatic Sports': <Pool />,
      'Racquet Sports': <SportsTennis />,
    };
    return icons[category] || <Sports />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Team Sports': '#ef4444',
      'Individual Sports': '#10b981',
      'Aquatic Sports': '#06b6d4',
      'Racquet Sports': '#f59e0b',
    };
    return colors[category] || '#64748b';
  };

  const getSportIcon = (sportName: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Basketball': <SportsBasketball />,
      'Football (Soccer)': <SportsSoccer />,
      'Track & Field': <TrackChanges />,
      'Swimming': <Pool />,
      'Tennis': <SportsTennis />,
      'Volleyball': <SportsVolleyball />,
    };
    return icons[sportName] || <Sports />;
  };

  const filteredSports = sports.filter(sport => {
    const matchesSearch = sport.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sport.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || sport.category === selectedCategory;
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
                Sports & Athletics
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
                Championship teams, state-of-the-art facilities, and a commitment to athletic excellence. Join our winning tradition.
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
              { number: '15+', label: 'Sports Programs', icon: <Sports /> },
              { number: '200+', label: 'Student Athletes', icon: <Groups /> },
              { number: '25+', label: 'Championship Titles', icon: <EmojiEvents /> },
              { number: '95%', label: 'Academic Success Rate', icon: <TrendingUp /> },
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
              Our Sports Programs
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
              Explore our comprehensive range of sports and athletic programs
            </Typography>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search sports by name or description..."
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
                  {filteredSports.length} sport{filteredSports.length !== 1 ? 's' : ''} found
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Sports Grid */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 3 }}>
            {filteredSports.map((sport, index) => (
              <Grid item xs={12} md={sport.featured ? 12 : 6} key={sport.id}>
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
                      flexDirection: { xs: 'column', md: sport.featured ? 'row' : 'column' },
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
                      height={sport.featured ? 300 : 200}
                      image={sport.image}
                      alt={sport.name}
                      sx={{ 
                        objectFit: 'cover',
                        width: { xs: '100%', md: sport.featured ? '40%' : '100%' },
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
                            icon={getCategoryIcon(sport.category)}
                            label={sport.category}
                            size="small"
                            sx={{
                              backgroundColor: `${getCategoryColor(sport.category)}20`,
                              color: getCategoryColor(sport.category),
                              fontWeight: 600,
                            }}
                          />
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            {getSportIcon(sport.name)}
                            <Typography variant="caption" sx={{ color: '#64748b' }}>
                              {sport.players} players
                            </Typography>
                          </Box>
                        </Box>
                        <Typography
                          variant={sport.featured ? 'h4' : 'h6'}
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                            mb: 2,
                            lineHeight: 1.3,
                            fontSize: sport.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                          }}
                        >
                          {sport.name}
                        </Typography>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#64748b',
                            lineHeight: 1.6,
                            mb: 3,
                          }}
                        >
                          {sport.description}
                        </Typography>
                        
                        <List dense>
                          <ListItem sx={{ py: 0.5, px: 0 }}>
                            <ListItemIcon sx={{ minWidth: 24 }}>
                              <Schedule sx={{ fontSize: 16, color: '#10b981' }} />
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                  {sport.schedule}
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
                                  {sport.location}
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
                                  Coach: {sport.coach}
                                </Typography>
                              }
                            />
                          </ListItem>
                        </List>

                        {sport.achievements.length > 0 && (
                          <Box sx={{ mt: 2 }}>
                            <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600, mb: 1 }}>
                              Recent Achievements:
                            </Typography>
                            <List dense>
                              {sport.achievements.slice(0, sport.featured ? 3 : 2).map((achievement, idx) => (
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
                          Join Team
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

      {/* Team Records Section */}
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
              Team Records
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Current season standings and upcoming games
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {teams.map((team, index) => (
              <Grid item xs={12} md={6} key={team.id}>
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
                      {getSportIcon(team.sport)}
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b' }}>
                          {team.sport} - {team.level}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                          Record: {team.record}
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
                              Next Game: {team.nextGame}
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
                              Coach: {team.coach}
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
                              Captain: {team.captain}
                            </Typography>
                          }
                        />
                      </ListItem>
                    </List>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default SportsPage;

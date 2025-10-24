import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Tabs,
  Tab,
  Paper,
  CircularProgress,
} from '@mui/material';
import {
  CalendarMonth,
  AccessTime,
  LocationOn,
  ArrowForward,
  TrendingUp,
  EmojiEvents,
  School,
  Groups,
  Celebration,
  Campaign,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useContent } from '../contexts/ContentContext';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  readTime?: string;
}

interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  registrationLink?: string;
}

const NewsEventsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const { newsEventsContent, loading, error } = useContent();

  const handleReadMore = (newsItem: NewsItem) => {
    // Scroll to top immediately when navigating
    window.scrollTo(0, 0);
    
    navigate(`/news/${newsItem.id}`, { 
      state: { newsItem } 
    });
  };

  // Use CMS data if available, otherwise fall back to hardcoded data
  const newsItems: NewsItem[] = newsEventsContent?.news || [
    {
      id: 1,
      title: 'Students Excel at National Science Competition',
      excerpt: 'Our Form 5 students won gold medals at the National Science Olympiad, showcasing exceptional talent in physics and chemistry.',
      date: 'December 15, 2024',
      category: 'Achievement',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      featured: true,
      readTime: '3 min read',
    },
    {
      id: 2,
      title: 'New STEM Laboratory Opens',
      excerpt: 'State-of-the-art facilities now available for advanced scientific research and experimentation.',
      date: 'December 10, 2024',
      category: 'School',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      readTime: '2 min read',
    },
    {
      id: 3,
      title: 'Alumni Success: Dr. Sarah Johnson',
      excerpt: 'Class of 2015 graduate receives prestigious medical research award at Johns Hopkins University.',
      date: 'December 5, 2024',
      category: 'Alumni',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      readTime: '4 min read',
    },
    {
      id: 4,
      title: 'Basketball Team Wins Regional Championship',
      excerpt: 'Wamagriso dominates the court with an undefeated season, bringing home the regional trophy.',
      date: 'November 28, 2024',
      category: 'Sports',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      readTime: '3 min read',
    },
  ];

  const upcomingEvents: EventItem[] = newsEventsContent?.events || [
    {
      id: 1,
      title: 'Open House 2025',
      date: 'January 15, 2025',
      time: '10:00 AM - 2:00 PM',
      location: 'Main School',
      category: 'Admissions',
              description: 'Explore our school, meet faculty, and learn about our programs.',
      registrationLink: '/register/open-house',
    },
    {
      id: 2,
      title: 'Science Fair Exhibition',
      date: 'January 22, 2025',
      time: '9:00 AM - 4:00 PM',
      location: 'Science Building',
      category: 'Academic',
      description: 'Students showcase innovative projects and research.',
    },
    {
      id: 3,
      title: 'Parent-Teacher Conference',
      date: 'January 28, 2025',
      time: '3:00 PM - 6:00 PM',
      location: 'Various Classrooms',
      category: 'Parents',
      description: 'Discuss student progress and academic planning.',
    },
    {
      id: 4,
      title: 'Cultural Day Celebration',
      date: 'February 5, 2025',
      time: 'All Day',
      location: 'School Grounds',
      category: 'Culture',
      description: 'Celebrate diversity with performances, food, and exhibitions.',
    },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category.toLowerCase()) {
      case 'achievement':
      case 'academic':
        return <EmojiEvents />;
      case 'sports':
        return <TrendingUp />;
      case 'school':
      case 'admissions':
        return <School />;
      case 'alumni':
      case 'parents':
        return <Groups />;
      case 'culture':
        return <Celebration />;
      default:
        return <Campaign />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'achievement':
        return '#fbbf24';
      case 'sports':
        return '#10b981';
      case 'school':
      case 'admissions':
        return '#0ea5e9';
      case 'alumni':
        return '#8b5cf6';
      case 'culture':
        return '#ec4899';
      default:
        return '#6b7280';
    }
  };

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
      }}
    >
      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="overline"
              sx={{
                color: '#059669',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '0.875rem',
              }}
            >
              Stay Connected
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                fontWeight: 800,
                color: '#0f172a',
                mt: 1,
                mb: 2,
              }}
            >
              News & Events
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                maxWidth: 600,
                mx: 'auto',
                fontWeight: 400,
              }}
            >
              Stay updated with the latest happenings, achievements, and upcoming events at Wamagriso School
            </Typography>
          </Box>
        </motion.div>

        {/* Tabs */}
        <Box sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            centered
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                minWidth: { xs: 100, sm: 120 },
                px: { xs: 1, sm: 2 },
              },
              '& .Mui-selected': {
                color: '#059669',
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#059669',
                height: 3,
              },
              '& .MuiTabs-scrollButtons': {
                color: '#059669',
              },
            }}
          >
            <Tab label="Latest News" />
            <Tab label="Upcoming Events" />
            <Tab label="Calendar" />
          </Tabs>
        </Box>

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} />
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography color="error" variant="h6">
              {error}
            </Typography>
          </Box>
        )}

        {/* News Tab */}
        {activeTab === 0 && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Grid container spacing={4}>
              {/* Featured News */}
              {newsItems.filter(item => item.featured).map((item) => (
                <Grid item xs={12} key={item.id}>
                  <Card
                    component={motion.div}
                    whileHover={{ y: -4 }}
                    sx={{
                      overflow: 'hidden',
                      borderRadius: 3,
                      boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                    }}
                  >
                    <Grid container>
                      <Grid item xs={12} md={6}>
                        <CardMedia
                          component="img"
                          height="400"
                          image={item.image}
                          alt={item.title}
                          sx={{ objectFit: 'cover', height: '100%' }}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <CardContent sx={{ p: 4 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                            <Chip
                              icon={getCategoryIcon(item.category)}
                              label={item.category}
                              size="small"
                              sx={{
                                backgroundColor: `${getCategoryColor(item.category)}20`,
                                color: getCategoryColor(item.category),
                                fontWeight: 600,
                              }}
                            />
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                              <Typography variant="caption" sx={{ color: '#64748b', whiteSpace: 'nowrap' }}>
                                {item.date}
                              </Typography>
                              {item.readTime && (
                                <Typography variant="caption" sx={{ color: '#64748b', whiteSpace: 'nowrap' }}>
                                  • {item.readTime}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 700,
                              color: '#0f172a',
                              mb: 2,
                              lineHeight: 1.2,
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#475569',
                              mb: 3,
                              lineHeight: 1.7,
                            }}
                          >
                            {item.excerpt}
                          </Typography>
                          <Button
                            endIcon={<ArrowForward />}
                            onClick={() => handleReadMore(item)}
                            sx={{
                              color: '#059669',
                              fontWeight: 600,
                              textTransform: 'none',
                              '&:hover': {
                                backgroundColor: 'rgba(30, 64, 175, 0.04)',
                              },
                            }}
                          >
                            Read Full Story
                          </Button>
                        </CardContent>
                      </Grid>
                    </Grid>
                  </Card>
                </Grid>
              ))}

              {/* Regular News Items */}
              {newsItems.filter(item => !item.featured).map((item, index) => (
                <Grid item xs={12} md={4} key={item.id}>
                  <Card
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -4 }}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 2,
                      overflow: 'hidden',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={item.image}
                      alt={item.title}
                    />
                    <CardContent sx={{ flexGrow: 1, p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, flexWrap: 'wrap' }}>
                        <Chip
                          icon={getCategoryIcon(item.category)}
                          label={item.category}
                          size="small"
                          sx={{
                            backgroundColor: `${getCategoryColor(item.category)}20`,
                            color: getCategoryColor(item.category),
                            fontWeight: 600,
                            fontSize: '0.75rem',
                          }}
                        />
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                          <Typography variant="caption" sx={{ color: '#94a3b8', whiteSpace: 'nowrap' }}>
                            {item.date}
                          </Typography>
                          {item.readTime && (
                            <Typography variant="caption" sx={{ color: '#94a3b8', whiteSpace: 'nowrap' }}>
                              • {item.readTime}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          color: '#1e293b',
                          mb: 1,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.6,
                        }}
                      >
                        {item.excerpt}
                      </Typography>
                    </CardContent>
                    <CardActions sx={{ px: 3, pb: 3 }}>
                      <Button
                        size="small"
                        endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                        onClick={() => handleReadMore(item)}
                        sx={{
                          color: '#059669',
                          fontWeight: 600,
                          textTransform: 'none',
                        }}
                      >
                        Read More
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* View All News Button */}
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                variant="outlined"
                size="large"
                endIcon={<ArrowForward />}
                sx={{
                  borderColor: '#059669',
                  color: '#059669',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 2,
                  '&:hover': {
                    borderColor: '#1e3a8a',
                    backgroundColor: 'rgba(30, 64, 175, 0.04)',
                  },
                }}
              >
                View All News
              </Button>
            </Box>
          </motion.div>
        )}

        {/* Events Tab */}
        {activeTab === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Grid container spacing={3}>
              {upcomingEvents.map((event, index) => (
                <Grid item xs={12} md={6} key={event.id}>
                  <Paper
                    component={motion.div}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        borderColor: '#059669',
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Chip
                        icon={getCategoryIcon(event.category)}
                        label={event.category}
                        size="small"
                        sx={{
                          backgroundColor: `${getCategoryColor(event.category)}20`,
                          color: getCategoryColor(event.category),
                          fontWeight: 600,
                        }}
                      />
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.5,
                          color: '#ef4444',
                          fontWeight: 600,
                        }}
                      >
                        <CalendarMonth sx={{ fontSize: 18 }} />
                        <Typography variant="caption">
                          {event.date.split(',')[0]}
                        </Typography>
                      </Box>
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

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccessTime sx={{ fontSize: 16, color: '#64748b' }} />
                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                          {event.time}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LocationOn sx={{ fontSize: 16, color: '#64748b' }} />
                        <Typography variant="body2" sx={{ color: '#64748b' }}>
                          {event.location}
                        </Typography>
                      </Box>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{
                        color: '#475569',
                        mb: 3,
                        flexGrow: 1,
                      }}
                    >
                      {event.description}
                    </Typography>

                    {event.registrationLink && (
                      <Button
                        variant="contained"
                        fullWidth
                        sx={{
                          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                          textTransform: 'none',
                          fontWeight: 600,
                          py: 1,
                        }}
                      >
                        Register Now
                      </Button>
                    )}
                  </Paper>
                </Grid>
              ))}
            </Grid>

            {/* View Full Calendar */}
            <Box sx={{ textAlign: 'center', mt: 6 }}>
              <Button
                variant="outlined"
                size="large"
                startIcon={<CalendarMonth />}
                sx={{
                  borderColor: '#059669',
                  color: '#059669',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  borderRadius: 2,
                  '&:hover': {
                    borderColor: '#1e3a8a',
                    backgroundColor: 'rgba(30, 64, 175, 0.04)',
                  },
                }}
              >
                View Full Calendar
              </Button>
            </Box>
          </motion.div>
        )}

        {/* Calendar Tab */}
        {activeTab === 2 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" sx={{ color: '#64748b', mb: 3 }}>
              Full calendar view coming soon...
            </Typography>
            <Button
              variant="contained"
              startIcon={<CalendarMonth />}
              sx={{
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                px: 4,
                py: 1.5,
                textTransform: 'none',
                fontWeight: 600,
              }}
            >
              Download Academic Calendar
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  );
};

export default NewsEventsSection;
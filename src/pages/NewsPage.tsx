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

  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
} from '@mui/material';
import {

  Search,
  FilterList,
  ArrowForward,
  TrendingUp,
  EmojiEvents,
  School,
  Groups,
  Celebration,
  Campaign,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

import EnhancedNavigation from '../components/EnhancedNavigation';
import EnhancedFooter from '../components/EnhancedFooter';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  readTime?: string;
  author?: string;
}

const NewsPage: React.FC = () => {

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();


  const newsItems: NewsItem[] = [
    {
      id: 1,
      title: 'Students Excel at National Science Competition',
      excerpt: 'Our Form 5 students won gold medals at the National Science Olympiad, showcasing exceptional talent in physics and chemistry.',
      date: 'December 15, 2024',
      category: 'Achievement',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      featured: true,
      readTime: '3 min read',
      author: 'Dr. Sarah Johnson',
    },
    {
      id: 2,
      title: 'New STEM Laboratory Opens',
      excerpt: 'State-of-the-art facilities now available for advanced scientific research and experimentation.',
      date: 'December 10, 2024',
      category: 'School',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      readTime: '2 min read',
      author: 'Mr. David Kamara',
    },
    {
      id: 3,
      title: 'Alumni Success: Dr. Sarah Johnson',
      excerpt: 'Class of 2015 graduate receives prestigious medical research award at Johns Hopkins University.',
      date: 'December 5, 2024',
      category: 'Alumni',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      readTime: '4 min read',
      author: 'Ms. Fatima Bangura',
    },
    {
      id: 4,
      title: 'Basketball Team Wins Regional Championship',
      excerpt: 'Wamagriso dominates the court with an undefeated season, bringing home the regional trophy.',
      date: 'November 28, 2024',
      category: 'Sports',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      readTime: '3 min read',
      author: 'Coach Michael Sesay',
    },
    {
      id: 5,
      title: 'Annual Cultural Day Celebration',
      excerpt: 'Students showcase Sierra Leone\'s rich cultural heritage through music, dance, and traditional arts.',
      date: 'November 20, 2024',
      category: 'Event',
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      readTime: '2 min read',
      author: 'Mrs. Aminata Conteh',
    },
    {
      id: 6,
      title: 'Mathematics Department Receives Award',
      excerpt: 'Recognition for outstanding performance in WASSCE mathematics results over the past three years.',
      date: 'November 15, 2024',
      category: 'Academic',
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      readTime: '3 min read',
      author: 'Dr. Ibrahim Koroma',
    },
  ];

  const categories = ['all', 'Achievement', 'School', 'Alumni', 'Sports', 'Event', 'Academic'];

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Achievement': <TrendingUp />,
      'School': <School />,
      'Alumni': <Groups />,
      'Sports': <EmojiEvents />,
      'Event': <Celebration />,
      'Academic': <Campaign />,
    };
    return icons[category] || <School />;
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Achievement': '#10b981',
      'School': '#3b82f6',
      'Alumni': '#8b5cf6',
      'Sports': '#f59e0b',
      'Event': '#ef4444',
      'Academic': '#06b6d4',
    };
    return colors[category] || '#64748b';
  };

  const handleReadMore = (newsItem: NewsItem) => {
    // Scroll to top immediately when navigating
    window.scrollTo(0, 0);
    
    navigate(`/news/${newsItem.id}`, { 
      state: { newsItem } 
    });
  };

  const filteredNews = newsItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredNews.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedNews = filteredNews.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box sx={{ 
        py: { xs: 10, md: 16 }, 
        bgcolor: 'background.default',
        backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0.6) 100%), url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1600&auto=format&fit=crop)',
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
                News & Events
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
                Stay updated with the latest happenings, achievements, and upcoming events at Wamagriso School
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
              Find Articles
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
              Search and filter through our latest news and events
            </Typography>
          </Box>
          
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search news and events..."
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
                  {filteredNews.length} article{filteredNews.length !== 1 ? 's' : ''} found
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* News Content */}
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
              Latest News
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Discover the latest happenings at Wamagriso School
            </Typography>
          </Box>

          {paginatedNews.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h5" sx={{ color: '#64748b', mb: 2 }}>
                No articles found
              </Typography>
              <Typography variant="body1" sx={{ color: '#94a3b8' }}>
                Try adjusting your search terms or filters
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={{ xs: 4, md: 3 }}>
              {paginatedNews.map((item, index) => (
                <Grid item xs={12} md={item.featured ? 12 : 6} key={item.id}>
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
                        flexDirection: { xs: 'column', md: item.featured ? 'row' : 'column' },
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
                        height={item.featured ? 300 : 200}
                        image={item.image}
                        alt={item.title}
                        sx={{ 
                          objectFit: 'cover',
                          width: { xs: '100%', md: item.featured ? '50%' : '100%' },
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
                            variant={item.featured ? 'h4' : 'h6'}
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                              mb: 2,
                              lineHeight: 1.3,
                              fontSize: item.featured ? { xs: '1.5rem', md: '2rem' } : '1.1rem',
                            }}
                          >
                            {item.title}
                          </Typography>
                          <Typography
                            variant="body1"
                            sx={{
                              color: '#64748b',
                              lineHeight: 1.6,
                              mb: 2,
                            }}
                          >
                            {item.excerpt}
                          </Typography>
                          {item.author && (
                            <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                              By {item.author}
                            </Typography>
                          )}
                        </Box>
                        <CardActions sx={{ px: 0, pb: 0, pt: 2 }}>
                          <Button
                            endIcon={<ArrowForward />}
                            onClick={() => handleReadMore(item)}
                            sx={{
                              color: '#10b981',
                              fontWeight: 600,
                              textTransform: 'none',
                              px: 0,
                              '&:hover': {
                                backgroundColor: 'rgba(16, 185, 129, 0.04)',
                              },
                            }}
                          >
                            Read Full Story
                          </Button>
                        </CardActions>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              mt: 8,
              pt: 4,
              borderTop: '1px solid #e2e8f0',
            }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(event, page) => setCurrentPage(page)}
                color="primary"
                sx={{
                  '& .MuiPaginationItem-root': {
                    color: '#64748b',
                    border: '1px solid #e2e8f0',
                    borderRadius: 2,
                    '&.Mui-selected': {
                      backgroundColor: '#10b981',
                      color: 'white',
                      borderColor: '#10b981',
                    },
                    '&:hover': {
                      backgroundColor: 'rgba(16, 185, 129, 0.1)',
                      borderColor: '#10b981',
                    },
                  },
                }}
              />
            </Box>
          )}
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default NewsPage;

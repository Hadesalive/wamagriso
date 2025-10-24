import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Button,
  Chip,
  Breadcrumbs,
  Link,
  Divider,
  Grid,
  Paper,
} from '@mui/material';
import {
  ArrowBack,
  CalendarMonth,
  AccessTime,
  Share,
  BookmarkBorder,
  Person,
  Category,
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
  content?: string;
  author?: string;
}

const NewsDetailsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const newsItem: NewsItem = location.state?.newsItem;

  // Immediate scroll to top as soon as component starts rendering
  window.scrollTo(0, 0);

  // Scroll to top when component mounts or newsItem changes
  useEffect(() => {
    // Immediate scroll to top
    window.scrollTo(0, 0);
    
    // Also use requestAnimationFrame to ensure it happens after any layout calculations
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, [newsItem]);

  // If no news item data, redirect to home
  if (!newsItem) {
    navigate('/');
    return null;
  }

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

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: React.ReactElement } = {
      'Achievement': <Category />,
      'School': <Category />,
      'Alumni': <Person />,
      'Sports': <Category />,
      'Event': <Category />,
      'Academic': <Category />,
    };
    return icons[category] || <Category />;
  };

  // Mock full content for demonstration
  const fullContent = newsItem.content || `
    <p>This is the full story content for "${newsItem.title}". In a real application, this would come from your CMS or database.</p>
    
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
    
    <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    
    <h3>Key Highlights</h3>
    <ul>
      <li>Exceptional performance by our students</li>
      <li>Recognition at national level</li>
      <li>Continued commitment to excellence</li>
    </ul>
    
    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
  `;

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <EnhancedNavigation />
      
      {/* Breadcrumbs */}
      <Container maxWidth="lg" sx={{ pt: 2, pb: 1 }}>
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
          <Link
            component="button"
            variant="body2"
            onClick={() => navigate('/')}
            sx={{ 
              color: '#64748b',
              textDecoration: 'none',
              '&:hover': { color: '#059669' }
            }}
          >
            Home
          </Link>
          <Link
            component="button"
            variant="body2"
            onClick={() => navigate('/#news')}
            sx={{ 
              color: '#64748b',
              textDecoration: 'none',
              '&:hover': { color: '#059669' }
            }}
          >
            News & Events
          </Link>
          <Typography variant="body2" color="text.primary">
            {newsItem.title}
          </Typography>
        </Breadcrumbs>
      </Container>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Back Button */}
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate(-1)}
            sx={{
              mb: 3,
              color: '#059669',
              textTransform: 'none',
              fontWeight: 600,
              '&:hover': {
                backgroundColor: 'rgba(5, 150, 105, 0.04)',
              },
            }}
          >
            Back to News
          </Button>

          <Grid container spacing={4}>
            {/* Main Content */}
            <Grid item xs={12} lg={8}>
              <Card
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                }}
              >
                {/* Hero Image */}
                <CardMedia
                  component="img"
                  height="400"
                  image={newsItem.image}
                  alt={newsItem.title}
                  sx={{ objectFit: 'cover' }}
                />

                <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                  {/* Category and Meta Info */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3, flexWrap: 'wrap' }}>
                    <Chip
                      icon={getCategoryIcon(newsItem.category)}
                      label={newsItem.category}
                      size="small"
                      sx={{
                        backgroundColor: `${getCategoryColor(newsItem.category)}20`,
                        color: getCategoryColor(newsItem.category),
                        fontWeight: 600,
                      }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <CalendarMonth sx={{ fontSize: 16, color: '#64748b' }} />
                        <Typography variant="caption" sx={{ color: '#64748b' }}>
                          {newsItem.date}
                        </Typography>
                      </Box>
                      {newsItem.readTime && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <AccessTime sx={{ fontSize: 16, color: '#64748b' }} />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {newsItem.readTime}
                          </Typography>
                        </Box>
                      )}
                      {newsItem.author && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Person sx={{ fontSize: 16, color: '#64748b' }} />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {newsItem.author}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Box>

                  {/* Title */}
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 700,
                      color: '#0f172a',
                      mb: 3,
                      lineHeight: 1.2,
                      fontSize: { xs: '1.75rem', sm: '2rem', md: '2.5rem' },
                    }}
                  >
                    {newsItem.title}
                  </Typography>

                  {/* Excerpt */}
                  <Typography
                    variant="h6"
                    sx={{
                      color: '#475569',
                      mb: 4,
                      lineHeight: 1.6,
                      fontSize: { xs: '1rem', sm: '1.125rem' },
                      fontStyle: 'italic',
                    }}
                  >
                    {newsItem.excerpt}
                  </Typography>

                  <Divider sx={{ mb: 4 }} />

                  {/* Full Content */}
                  <Box
                    sx={{
                      '& h1, & h2, & h3, & h4, & h5, & h6': {
                        color: '#1e293b',
                        fontWeight: 700,
                        mb: 2,
                        mt: 3,
                      },
                      '& h3': {
                        fontSize: '1.5rem',
                        color: '#059669',
                      },
                      '& p': {
                        color: '#475569',
                        lineHeight: 1.8,
                        mb: 2,
                        fontSize: '1.1rem',
                      },
                      '& ul, & ol': {
                        color: '#475569',
                        lineHeight: 1.8,
                        mb: 2,
                        pl: 3,
                      },
                      '& li': {
                        mb: 1,
                      },
                      '& blockquote': {
                        borderLeft: '4px solid #059669',
                        pl: 3,
                        py: 1,
                        backgroundColor: 'rgba(5, 150, 105, 0.04)',
                        fontStyle: 'italic',
                        color: '#1e293b',
                        mb: 2,
                      },
                    }}
                    dangerouslySetInnerHTML={{ __html: fullContent }}
                  />
                </CardContent>
              </Card>
            </Grid>

            {/* Sidebar */}
            <Grid item xs={12} lg={4}>
              <Box sx={{ position: 'sticky', top: 100 }}>
                {/* Share Actions */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    mb: 3,
                    borderRadius: 2,
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
                    Share This Story
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<Share />}
                      sx={{
                        borderColor: '#059669',
                        color: '#059669',
                        textTransform: 'none',
                        '&:hover': {
                          borderColor: '#047857',
                          backgroundColor: 'rgba(5, 150, 105, 0.04)',
                        },
                      }}
                    >
                      Share
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<BookmarkBorder />}
                      sx={{
                        borderColor: '#64748b',
                        color: '#64748b',
                        textTransform: 'none',
                        '&:hover': {
                          borderColor: '#475569',
                          backgroundColor: 'rgba(100, 116, 139, 0.04)',
                        },
                      }}
                    >
                      Save
                    </Button>
                  </Box>
                </Paper>

                {/* Related News */}
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: 2,
                    border: '1px solid #e2e8f0',
                  }}
                >
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, color: '#1e293b' }}>
                    Related Stories
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#64748b' }}>
                    More related stories will be displayed here in a real implementation.
                  </Typography>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </motion.div>
      </Container>

      <EnhancedFooter />
    </Box>
  );
};

export default NewsDetailsPage;

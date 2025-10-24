import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardMedia,
  IconButton,
  Dialog,
  DialogContent,
  Tabs,
  Tab,
  Chip,
  Button,
  Paper,
} from '@mui/material';
import {
  PlayCircleOutline,
  Close,
  Image,
  Videocam,
  ThreeDRotation,
  ArrowBackIos,
  ArrowForwardIos,
  School,
  Science,
  SportsSoccer,
  LocalLibrary,
  Restaurant,
  Apartment,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface MediaItem {
  id: number;
  type: 'image' | 'video' | '360';
  thumbnail: string;
  src: string;
  title: string;
  category: string;
  description?: string;
}

interface Category {
  name: string;
  icon: React.ReactElement;
  count: number;
}

const MultimediaGallery: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const mediaItems: MediaItem[] = [
    {
      id: 1,
      type: 'video',
      thumbnail: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      src: '/assets/campus-tour.mp4',
          title: 'School Virtual Tour',
    category: 'School',
    description: 'Take a comprehensive virtual tour of our beautiful school',
    },
    {
      id: 2,
      type: 'image',
      thumbnail: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      src: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      title: 'Science Laboratory',
      category: 'Academics',
      description: 'State-of-the-art science facilities',
    },
    {
      id: 3,
      type: 'image',
      thumbnail: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      src: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      title: 'Sports Complex',
      category: 'Sports',
      description: 'Modern sports facilities for all activities',
    },
    {
      id: 4,
      type: 'video',
      thumbnail: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      src: '/assets/student-life.mp4',
      title: 'A Day in Student Life',
      category: 'Student Life',
      description: 'Experience a typical day at Wamagriso School',
    },
    {
      id: 5,
      type: '360',
      thumbnail: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      src: '/assets/library-360.jpg',
      title: 'Library 360° View',
      category: 'Academics',
      description: 'Explore our library in 360 degrees',
    },
    {
      id: 6,
      type: 'image',
      thumbnail: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      src: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      title: 'Dining Hall',
      category: 'School',
      description: 'Modern dining facilities',
    },
    {
      id: 7,
      type: 'video',
      thumbnail: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      src: '/assets/arts-performance.mp4',
      title: 'Arts Performance',
      category: 'Arts',
      description: 'Student showcase and performances',
    },
    {
      id: 8,
      type: 'image',
      thumbnail: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      src: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      title: 'Boarding Facilities',
      category: 'School',
      description: 'Comfortable boarding accommodations',
    },
  ];

  const categories: Category[] = [
    { name: 'All', icon: <School />, count: mediaItems.length },
    { name: 'School', icon: <Apartment />, count: 3 },
    { name: 'Academics', icon: <Science />, count: 2 },
    { name: 'Sports', icon: <SportsSoccer />, count: 1 },
    { name: 'Student Life', icon: <LocalLibrary />, count: 1 },
    { name: 'Arts', icon: <Restaurant />, count: 1 },
  ];

  const filteredMedia = selectedCategory === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category.toLowerCase() === selectedCategory.toLowerCase());

  const videoTours = mediaItems.filter(item => item.type === 'video');
  const images = mediaItems.filter(item => item.type === 'image');
  const virtual360 = mediaItems.filter(item => item.type === '360');

  const getMediaByTab = () => {
    switch (activeTab) {
      case 0: return filteredMedia;
      case 1: return videoTours;
      case 2: return images;
      case 3: return virtual360;
      default: return filteredMedia;
    }
  };

  const displayMedia = getMediaByTab();

  const handleMediaClick = (media: MediaItem, index: number) => {
    setSelectedMedia(media);
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleCloseLightbox = () => {
    setLightboxOpen(false);
    setSelectedMedia(null);
  };

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? displayMedia.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
    setSelectedMedia(displayMedia[newIndex]);
  };

  const handleNext = () => {
    const newIndex = currentIndex === displayMedia.length - 1 ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
    setSelectedMedia(displayMedia[newIndex]);
  };

  const getMediaIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlayCircleOutline sx={{ fontSize: 60 }} />;
      case '360': return <ThreeDRotation sx={{ fontSize: 60 }} />;
      default: return null;
    }
  };

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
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
                color: '#10b981',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '0.875rem',
              }}
            >
              Virtual Experience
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
              Explore Our School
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
                              Take a virtual tour through our facilities, classrooms, and school life
            </Typography>
          </Box>
        </motion.div>

        {/* Featured Video Tour */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Paper
            elevation={0}
            sx={{
              mb: 8,
              borderRadius: 3,
              overflow: 'hidden',
              position: 'relative',
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            }}
          >
            <Grid container>
              <Grid item xs={12} md={6}>
                <Box sx={{ p: { xs: 4, md: 6 }, color: 'white' }}>
                  <Chip
                    icon={<Videocam sx={{ color: 'white !important' }} />}
                    label="Featured Tour"
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.2)',
                      color: 'white',
                      fontWeight: 600,
                      mb: 3,
                    }}
                  />
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 2,
                      fontSize: { xs: '2rem', md: '2.5rem' },
                    }}
                  >
                    Virtual School Tour
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      mb: 4,
                      opacity: 0.95,
                      lineHeight: 1.7,
                    }}
                  >
                    Can't visit in person? Take our comprehensive virtual tour and explore 
                                          every corner of our school from the comfort of your home. Experience our 
                    state-of-the-art facilities, vibrant student life, and beautiful grounds.
                  </Typography>
                  <Box sx={{ 
                    display: 'flex', 
                    gap: { xs: 1, sm: 2 }, 
                    flexWrap: 'wrap',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: { xs: 'stretch', sm: 'flex-start' },
                  }}>
                    <Button
                      variant="contained"
                      size="large"
                      startIcon={<PlayCircleOutline />}
                      onClick={() => handleMediaClick(videoTours[0], 0)}
                      sx={{
                        backgroundColor: 'white',
                        color: '#10b981',
                        fontWeight: 600,
                        textTransform: 'none',
                        px: 3,
                        width: { xs: '100%', sm: 'auto' },
                        '&:hover': {
                          backgroundColor: '#f1f5f9',
                        },
                      }}
                    >
                      Start Virtual Tour
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      sx={{
                        borderColor: 'white',
                        color: 'white',
                        fontWeight: 600,
                        textTransform: 'none',
                        px: 3,
                        width: { xs: '100%', sm: 'auto' },
                        '&:hover': {
                          borderColor: 'white',
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    >
                      Schedule Live Tour
                    </Button>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box
                  sx={{
                    height: 400,
                    position: 'relative',
                    backgroundImage: `url('/assets/african-high-school-pupils-uniform-600nw-2530544461.webp')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    },
                  }}
                >
                  <IconButton
                    onClick={() => handleMediaClick(videoTours[0], 0)}
                    sx={{
                      position: 'relative',
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      '&:hover': {
                        backgroundColor: 'white',
                        transform: 'scale(1.1)',
                      },
                    }}
                  >
                    <PlayCircleOutline sx={{ fontSize: 80, color: '#10b981' }} />
                  </IconButton>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>

        {/* Media Type Tabs */}
        <Box sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(e, v) => setActiveTab(v)}
            centered
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                minWidth: { xs: 80, sm: 120 },
                px: { xs: 1, sm: 2 },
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
            <Tab icon={<Image />} label="All Media" />
            <Tab icon={<Videocam />} label="Video Tours" />
            <Tab icon={<Image />} label="Photo Gallery" />
            <Tab icon={<ThreeDRotation />} label="360° Views" />
          </Tabs>
        </Box>

        {/* Category Filter (for All Media tab) */}
        {activeTab === 0 && (
          <Box sx={{ 
            mb: 4, 
            display: 'flex', 
            gap: { xs: 1, sm: 2 }, 
            flexWrap: 'wrap', 
            justifyContent: { xs: 'flex-start', sm: 'center' },
            overflowX: 'auto',
            pb: 1,
            '&::-webkit-scrollbar': {
              height: 4,
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: '#f1f5f9',
              borderRadius: 2,
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#cbd5e1',
              borderRadius: 2,
            },
          }}>
            {categories.map((category) => (
              <Chip
                key={category.name}
                icon={category.icon}
                label={`${category.name} (${category.count})`}
                onClick={() => setSelectedCategory(category.name.toLowerCase())}
                size="small"
                sx={{
                  backgroundColor: selectedCategory === category.name.toLowerCase() ? '#10b981' : '#f1f5f9',
                  color: selectedCategory === category.name.toLowerCase() ? 'white' : '#475569',
                  fontWeight: 600,
                  fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  height: { xs: 28, sm: 32 },
                  minWidth: 'fit-content',
                  flexShrink: 0,
                  '&:hover': {
                    backgroundColor: selectedCategory === category.name.toLowerCase() ? '#059669' : '#e2e8f0',
                  },
                  '& .MuiChip-icon': {
                    fontSize: { xs: '1rem', sm: '1.25rem' },
                  },
                }}
              />
            ))}
          </Box>
        )}

        {/* Media Grid */}
        <Grid container spacing={3}>
          <AnimatePresence>
            {displayMedia.map((media, index) => (
              <Grid item xs={12} sm={6} md={4} key={media.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    sx={{
                      cursor: 'pointer',
                      borderRadius: 2,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                        '& .media-overlay': {
                          opacity: 1,
                        },
                      },
                    }}
                    onClick={() => handleMediaClick(media, index)}
                  >
                    <Box sx={{ position: 'relative', paddingTop: '66.67%' }}>
                      <CardMedia
                        component="img"
                        image={media.thumbnail}
                        alt={media.title}
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                      <Box
                        className="media-overlay"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.8) 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-end',
                          p: 2,
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                        }}
                      >
                        <Typography
                          variant="h6"
                          sx={{
                            color: 'white',
                            fontWeight: 700,
                            mb: 0.5,
                          }}
                        >
                          {media.title}
                        </Typography>
                        {media.description && (
                          <Typography
                            variant="body2"
                            sx={{
                              color: 'rgba(255, 255, 255, 0.9)',
                            }}
                          >
                            {media.description}
                          </Typography>
                        )}
                      </Box>
                      {media.type !== 'image' && (
                        <Box
                          sx={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            color: 'white',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
                          }}
                        >
                          {getMediaIcon(media.type)}
                        </Box>
                      )}
                      <Chip
                        label={media.category}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          backgroundColor: 'rgba(16, 185, 129, 0.9)',
                          color: 'white',
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </AnimatePresence>
        </Grid>

        {/* Lightbox Dialog */}
        <Dialog
          open={lightboxOpen}
          onClose={handleCloseLightbox}
          maxWidth="lg"
          fullWidth
          PaperProps={{
            sx: {
              backgroundColor: 'black',
              borderRadius: 0,
            },
          }}
        >
          <DialogContent sx={{ p: 0, position: 'relative' }}>
            {/* Close Button */}
            <IconButton
              onClick={handleCloseLightbox}
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                zIndex: 10,
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                },
              }}
            >
              <Close />
            </IconButton>

            {/* Navigation Buttons */}
            <IconButton
              onClick={handlePrevious}
              sx={{
                position: 'absolute',
                left: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                zIndex: 10,
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                },
              }}
            >
              <ArrowBackIos />
            </IconButton>
            <IconButton
              onClick={handleNext}
              sx={{
                position: 'absolute',
                right: 16,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'white',
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                zIndex: 10,
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                },
              }}
            >
              <ArrowForwardIos />
            </IconButton>

            {/* Media Content */}
            {selectedMedia && (
              <Box sx={{ position: 'relative', minHeight: '60vh' }}>
                {selectedMedia.type === 'video' ? (
                  <Box
                    sx={{
                      width: '100%',
                      height: '60vh',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'black',
                    }}
                  >
                    <video
                      controls
                      autoPlay
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                      }}
                    >
                      <source src={selectedMedia.src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </Box>
                ) : selectedMedia.type === '360' ? (
                  <Box
                    sx={{
                      width: '100%',
                      height: '60vh',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: '#1a1a1a',
                    }}
                  >
                    <Typography variant="h5" sx={{ color: 'white' }}>
                      360° View - {selectedMedia.title}
                    </Typography>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      width: '100%',
                      height: '60vh',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'black',
                    }}
                  >
                    <img
                      src={selectedMedia.src}
                      alt={selectedMedia.title}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                      }}
                    />
                  </Box>
                )}
                
                {/* Media Info */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.9) 100%)',
                    p: 3,
                    color: 'white',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    {selectedMedia.title}
                  </Typography>
                  {selectedMedia.description && (
                    <Typography variant="body1" sx={{ opacity: 0.9 }}>
                      {selectedMedia.description}
                    </Typography>
                  )}
                </Box>
              </Box>
            )}
          </DialogContent>
        </Dialog>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Box
            sx={{
              mt: 8,
              p: 6,
              borderRadius: 3,
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              textAlign: 'center',
            }}
          >
            <Typography
              variant="h4"
              sx={{
                color: 'white',
                fontWeight: 700,
                mb: 2,
              }}
            >
              Experience It In Person
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                mb: 4,
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              While our virtual tours give you a great overview, nothing beats experiencing 
                                    our school in person. Schedule a visit today!
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              gap: { xs: 1, sm: 2 }, 
              justifyContent: 'center', 
              flexWrap: 'wrap',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
            }}>
              <Button
                variant="contained"
                size="large"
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
                Schedule School Visit
              </Button>
              <Button
                variant="outlined"
                size="large"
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
                Download School Map
              </Button>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default MultimediaGallery;
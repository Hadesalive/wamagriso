import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,

} from '@mui/material';
import {
  RemoveRedEye,
  Flag,
  School,
  Groups,
  EmojiEvents,
  CheckCircle,
  AutoAwesome,
  Diversity3,
  Psychology,
  Public,
  Favorite,
  Balance,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';
import { schoolImages } from '../../config/imageUrls';

const MissionVisionPage: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const coreValues = [
    {
      icon: <School />,
      title: 'Excellence',
      description: 'Pursuing the highest standards in academics, character, and service.',
      color: '#10b981',
    },
    {
      icon: <Balance />,
      title: 'Integrity',
      description: 'Upholding honesty, transparency, and ethical behavior in all endeavors.',
      color: '#8b5cf6',
    },
    {
      icon: <Diversity3 />,
      title: 'Diversity',
      description: 'Celebrating Sierra Leone\'s multicultural heritage and global perspectives.',
      color: '#10b981',
    },
    {
      icon: <Psychology />,
      title: 'Innovation',
      description: 'Embracing creativity and forward-thinking in education and problem-solving.',
      color: '#f59e0b',
    },
    {
      icon: <Favorite />,
      title: 'Compassion',
      description: 'Fostering empathy and care for our community and nation.',
      color: '#ef4444',
    },
    {
      icon: <Public />,
      title: 'Global Citizenship',
      description: 'Preparing students to contribute positively to Sierra Leone and the world.',
      color: '#06b6d4',
    },
  ];

  const strategicGoals = [
    'Achieve 100% WASSCE pass rate with 80% distinctions by 2025',
    'Establish partnerships with top universities in Africa, Europe, and America',
    'Launch a national scholarship program for underprivileged students',
    'Build state-of-the-art STEM laboratories and innovation centers',
    'Develop Sierra Leone\'s first student-led community development initiative',
    'Create an alumni mentorship network spanning five continents',
  ];

  return (
    <>
      <EnhancedNavigation />
      
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: '50vh',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(30, 41, 59, 0.9)), url('${schoolImages.africanEducation.students2}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h1"
              sx={{
                color: 'white',
                fontSize: { xs: '2.5rem', md: '4rem' },
                fontWeight: 800,
                mb: 2,
                textAlign: 'center',
              }}
            >
              Our Mission & Vision
            </Typography>
            <Typography
              variant="h5"
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                maxWidth: 800,
                mx: 'auto',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Guiding principles that shape our commitment to educational excellence 
              and national development in Sierra Leone
            </Typography>
          </motion.div>
        </Container>
      </Box>

      {/* Mission Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Flag sx={{ fontSize: 48, mr: 2 }} />
                  <Typography variant="h3" sx={{ fontWeight: 800 }}>
                    Our Mission
                  </Typography>
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    lineHeight: 1.8,
                    fontWeight: 400,
                    mb: 3,
                  }}
                >
                  To provide transformative education that empowers Sierra Leonean youth 
                  with knowledge, skills, and values to become innovative leaders and 
                  responsible citizens who will drive positive change in our nation and beyond.
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.7,
                    opacity: 0.95,
                  }}
                >
                  We are committed to nurturing intellectual curiosity, moral integrity, 
                  and social responsibility while celebrating our rich cultural heritage 
                  and preparing students for success in an interconnected world.
                </Typography>
              </Paper>
            </motion.div>
          </Grid>

          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 5,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  height: '100%',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <RemoveRedEye sx={{ fontSize: 48, mr: 2 }} />
                  <Typography variant="h3" sx={{ fontWeight: 800 }}>
                    Our Vision
                  </Typography>
                </Box>
                <Typography
                  variant="h6"
                  sx={{
                    lineHeight: 1.8,
                    fontWeight: 400,
                    mb: 3,
                  }}
                >
                  To be West Africa's leading educational institution, recognized globally 
                  for academic excellence, character development, and producing graduates 
                  who shape Sierra Leone's future and contribute to Africa's renaissance.
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    lineHeight: 1.7,
                    opacity: 0.95,
                  }}
                >
                  By 2030, Wamagriso School will be the school of choice for families 
                  seeking holistic education that combines rigorous academics with strong 
                  moral foundations and practical life skills.
                </Typography>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>

      {/* Core Values Section */}
      <Box
        ref={ref}
        sx={{
          py: 8,
          background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        }}
      >
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: '#0f172a',
                textAlign: 'center',
                mb: 2,
              }}
            >
              Our Core Values
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                mb: 6,
                maxWidth: 600,
                mx: 'auto',
              }}
            >
              The principles that guide every decision and action at Wamagriso School
            </Typography>
          </motion.div>

          <Grid container spacing={4}>
            {coreValues.map((value, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 3,
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                        borderColor: value.color,
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          borderRadius: 2,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          backgroundColor: `${value.color}20`,
                          color: value.color,
                          mb: 3,
                        }}
                      >
                        {value.icon}
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 700,
                          mb: 2,
                        }}
                      >
                        {value.title}
                      </Typography>
                      <Typography
                        variant="body1"
                        sx={{
                          color: '#64748b',
                          lineHeight: 1.7,
                        }}
                      >
                        {value.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Strategic Goals Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={5}>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 700,
                color: '#0f172a',
                mb: 3,
              }}
            >
              Strategic Goals 2024-2030
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#64748b',
                mb: 4,
                lineHeight: 1.8,
              }}
            >
              Our ambitious roadmap to elevate education standards in Sierra Leone 
              and create lasting impact in our communities.
            </Typography>
            <Box
              component="img"
              src={schoolImages.africanEducation.graduation}
              alt="Strategic Goals"
              sx={{
                width: '100%',
                borderRadius: 3,
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              }}
            />
          </Grid>
          
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: 4,
                borderRadius: 3,
                backgroundColor: '#f8fafc',
              }}
            >
              <List>
                {strategicGoals.map((goal, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      mb: 2,
                      p: 2,
                      borderRadius: 2,
                      backgroundColor: 'white',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <ListItemIcon>
                      <CheckCircle sx={{ color: '#10b981' }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={goal}
                      primaryTypographyProps={{
                        sx: { fontWeight: 500, color: '#1e293b' }
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* Educational Philosophy */}
      <Box
        sx={{
          py: 8,
          background: 'linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%)',
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#0f172a',
              textAlign: 'center',
              mb: 6,
            }}
          >
            Our Educational Philosophy
          </Typography>
          
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 3,
                  backgroundColor: 'white',
                  textAlign: 'center',
                }}
              >
                <AutoAwesome sx={{ fontSize: 48, color: '#f59e0b', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Holistic Development
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b' }}>
                  Nurturing intellectual, physical, emotional, and spiritual growth 
                  to develop well-rounded individuals ready for life's challenges.
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 3,
                  backgroundColor: 'white',
                  textAlign: 'center',
                }}
              >
                <Groups sx={{ fontSize: 48, color: '#8b5cf6', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Collaborative Learning
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b' }}>
                  Fostering teamwork and peer learning while respecting individual 
                  talents and learning styles in our diverse student community.
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  height: '100%',
                  borderRadius: 3,
                  backgroundColor: 'white',
                  textAlign: 'center',
                }}
              >
                <EmojiEvents sx={{ fontSize: 48, color: '#10b981', mb: 2 }} />
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
                  Excellence & Service
                </Typography>
                <Typography variant="body1" sx={{ color: '#64748b' }}>
                  Pursuing personal excellence while cultivating a commitment to 
                  serve Sierra Leone and contribute to national development.
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default MissionVisionPage;
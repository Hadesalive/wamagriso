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
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  LinearProgress,
} from '@mui/material';
import {
  EmojiEvents,
  SportsSoccer,
  SportsBasketball,
  SportsTennis,
  SportsVolleyball,
  Pool,
  DirectionsRun,
  ArrowForward,
  Star,
  Groups,
  CalendarMonth,
  LocationOn,
  Timer,
  CheckCircle,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

interface Sport {
  id: number;
  name: string;
  icon: React.ReactNode;
  description: string;
  teamCount: number;
  championships: number;
  image: string;
  season: string;
}

interface Achievement {
  year: string;
  title: string;
  level: string;
}

interface UpcomingMatch {
  sport: string;
  opponent: string;
  date: string;
  time: string;
  location: string;
  isHome: boolean;
}

const AthleticsSection: React.FC = () => {
  const [selectedSport, setSelectedSport] = useState<number | null>(null);
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const sports: Sport[] = [
    {
      id: 1,
      name: 'Football',
      icon: <SportsSoccer />,
      description: 'Our football teams compete at the highest level with state-of-the-art training facilities.',
      teamCount: 4,
      championships: 12,
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      season: 'Aug - Dec',
    },
    {
      id: 2,
      name: 'Basketball',
      icon: <SportsBasketball />,
      description: 'Home to regional champions with both boys and girls teams excelling.',
      teamCount: 3,
      championships: 8,
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      season: 'Jan - Apr',
    },
    {
      id: 3,
      name: 'Athletics',
      icon: <DirectionsRun />,
      description: 'Track and field excellence with multiple national record holders.',
      teamCount: 1,
      championships: 15,
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      season: 'Year Round',
    },
    {
      id: 4,
      name: 'Volleyball',
      icon: <SportsVolleyball />,
      description: 'Dynamic teams fostering teamwork and competitive spirit.',
      teamCount: 2,
      championships: 6,
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      season: 'Sep - Feb',
    },
    {
      id: 5,
      name: 'Tennis',
      icon: <SportsTennis />,
      description: 'Individual excellence meets team spirit on our modern courts.',
      teamCount: 2,
      championships: 4,
      image: '/assets/african-high-school-pupils-uniform-600nw-2530544461.webp',
      season: 'Mar - Jun',
    },
    {
      id: 6,
      name: 'Swimming',
      icon: <Pool />,
      description: 'Olympic-size pool facilities nurturing aquatic champions.',
      teamCount: 1,
      championships: 10,
      image: '/assets/desola-lanre-ologun-IgUR1iX0mqM-unsplash.jpg',
      season: 'Year Round',
    },
  ];

  const recentAchievements: Achievement[] = [
    { year: '2024', title: 'National Football Champions', level: 'National' },
    { year: '2024', title: 'Regional Basketball Winners', level: 'Regional' },
    { year: '2024', title: '5 Athletes to National Team', level: 'National' },
    { year: '2023', title: 'Swimming Records Broken', level: 'National' },
  ];

  const upcomingMatches: UpcomingMatch[] = [
    {
      sport: 'Football',
      opponent: 'St. Mary\'s Academy',
      date: 'Jan 20',
      time: '3:00 PM',
      location: 'Home Field',
      isHome: true,
    },
    {
      sport: 'Basketball',
      opponent: 'Kings College',
      date: 'Jan 22',
      time: '4:00 PM',
      location: 'Away',
      isHome: false,
    },
    {
      sport: 'Volleyball',
      opponent: 'Methodist High',
      date: 'Jan 25',
      time: '2:00 PM',
      location: 'Sports Complex',
      isHome: true,
    },
  ];

  const athleticsStats = [
    { label: 'Active Athletes', value: 450 },
    { label: 'Sports Teams', value: 15 },
    { label: 'Championships Won', value: 55 },
    { label: 'Professional Coaches', value: 12 },
  ];

  return (
    <Box
      ref={ref}
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          right: -200,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="overline"
              sx={{
                color: '#10b981',
                fontWeight: 700,
                letterSpacing: 2,
                fontSize: '0.875rem',
              }}
            >
              Athletics & Sports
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
              Champions in the Making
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
              Building character, teamwork, and excellence through competitive sports and physical education
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Overview */}
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {athleticsStats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: '#10b981',
                      mb: 1,
                    }}
                  >
                    {inView && (
                      <CountUp
                        end={stat.value}
                        duration={2}
                        suffix={stat.value > 100 ? '+' : ''}
                      />
                    )}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748b',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: 1,
                      fontSize: '0.75rem',
                    }}
                  >
                    {stat.label}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Sports Programs */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: '#1e293b',
            mb: 4,
          }}
        >
          Our Sports Programs
        </Typography>

        <Grid container spacing={3} sx={{ mb: 8 }}>
          {sports.map((sport, index) => (
            <Grid item xs={12} sm={6} md={4} key={sport.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    borderRadius: 2,
                    overflow: 'hidden',
                    '&:hover': {
                      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    },
                  }}
                  onClick={() => setSelectedSport(sport.id)}
                >
                  <Box sx={{ position: 'relative', height: 200 }}>
                    <CardMedia
                      component="img"
                      height="200"
                      image={sport.image}
                      alt={sport.name}
                      sx={{
                        filter: 'brightness(0.7)',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.7) 100%)',
                        display: 'flex',
                        alignItems: 'flex-end',
                        p: 2,
                      }}
                    >
                      <Box sx={{ color: 'white' }}>
                        {sport.icon}
                      </Box>
                      <Typography
                        variant="h5"
                        sx={{
                          color: 'white',
                          fontWeight: 700,
                          ml: 2,
                        }}
                      >
                        {sport.name}
                      </Typography>
                    </Box>
                    <Chip
                      label={sport.season}
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 16,
                        right: 16,
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  <CardContent>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                        mb: 2,
                        minHeight: 48,
                      }}
                    >
                      {sport.description}
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Groups sx={{ fontSize: 18, color: '#10b981' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {sport.teamCount} Teams
                          </Typography>
                        </Box>
                      </Grid>
                      <Grid item xs={6}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <EmojiEvents sx={{ fontSize: 18, color: '#fbbf24' }} />
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {sport.championships} Titles
                          </Typography>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Recent Achievements & Upcoming Matches */}
        <Grid container spacing={4}>
          {/* Recent Achievements */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                  border: '1px solid #fbbf24',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <EmojiEvents sx={{ fontSize: 32, color: '#f59e0b', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#92400e' }}>
                    Recent Achievements
                  </Typography>
                </Box>
                <List>
                  {recentAchievements.map((achievement, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemIcon>
                        <CheckCircle sx={{ color: '#f59e0b' }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={achievement.title}
                        secondary={
                          <Box sx={{ display: 'flex', gap: 2, mt: 0.5 }}>
                            <Chip
                              label={achievement.year}
                              size="small"
                              sx={{
                                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                                color: '#92400e',
                                fontWeight: 600,
                                height: 20,
                              }}
                            />
                            <Chip
                              label={achievement.level}
                              size="small"
                              sx={{
                                backgroundColor: 'rgba(245, 158, 11, 0.2)',
                                color: '#92400e',
                                fontWeight: 600,
                                height: 20,
                              }}
                            />
                          </Box>
                        }
                        primaryTypographyProps={{
                          sx: { fontWeight: 600, color: '#92400e' }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
                <Button
                  fullWidth
                  variant="contained"
                  sx={{
                    mt: 2,
                    backgroundColor: '#f59e0b',
                    color: 'white',
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: '#d97706',
                    },
                  }}
                >
                  View All Achievements
                </Button>
              </Paper>
            </motion.div>
          </Grid>

          {/* Upcoming Matches */}
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <CalendarMonth sx={{ fontSize: 32, color: '#0ea5e9', mr: 2 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b' }}>
                    Upcoming Matches
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {upcomingMatches.map((match, index) => (
                    <Paper
                      key={index}
                      elevation={0}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        backgroundColor: '#f8fafc',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1e293b' }}>
                          {match.sport}
                        </Typography>
                        <Chip
                          label={match.isHome ? 'HOME' : 'AWAY'}
                          size="small"
                          sx={{
                            backgroundColor: match.isHome ? '#10b981' : '#6b7280',
                            color: 'white',
                            fontWeight: 700,
                            fontSize: '0.65rem',
                            height: 20,
                          }}
                        />
                      </Box>
                      <Typography variant="body2" sx={{ color: '#475569', mb: 1 }}>
                        vs {match.opponent}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <CalendarMonth sx={{ fontSize: 14, color: '#64748b' }} />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {match.date}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <Timer sx={{ fontSize: 14, color: '#64748b' }} />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {match.time}
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                          <LocationOn sx={{ fontSize: 14, color: '#64748b' }} />
                          <Typography variant="caption" sx={{ color: '#64748b' }}>
                            {match.location}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>
                  ))}
                </Box>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 3,
                    borderColor: '#0ea5e9',
                    color: '#0ea5e9',
                    textTransform: 'none',
                    fontWeight: 600,
                    '&:hover': {
                      borderColor: '#10b981',
                      backgroundColor: 'rgba(59, 130, 246, 0.04)',
                    },
                  }}
                >
                  View Full Schedule
                </Button>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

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
              background: 'linear-gradient(135deg, #059669 0%, #1e3a8a 100%)',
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
              Join Our Winning Teams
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
              Discover your athletic potential and be part of our championship legacy. 
              Tryouts for the new season are starting soon!
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: 'white',
                  color: '#059669',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    backgroundColor: '#f1f5f9',
                  },
                }}
              >
                Register for Tryouts
              </Button>
              <Button
                variant="outlined"
                size="large"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  px: 4,
                  py: 1.5,
                  textTransform: 'none',
                  fontWeight: 600,
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Meet Our Coaches
              </Button>
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default AthleticsSection;
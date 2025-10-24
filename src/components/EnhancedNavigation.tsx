import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Container,
  Typography,
  Menu,

  Paper,
  Grid,
  Divider,
  Chip,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close,
  ExpandMore,
  School,
  Person,
  Groups,
  CalendarMonth,
  Description,
  Phone,
  LocationOn,
  ArrowForward,
} from '@mui/icons-material';


interface MegaMenuItem {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  href: string;
  badge?: string;
}

interface NavSection {
  label: string;
  href?: string;
  megaMenu?: {
    sections: {
      title: string;
      items: MegaMenuItem[];
    }[];
    featured?: {
      title: string;
      description: string;
      image?: string;
      cta: string;
      href: string;
    };
  };
}

// Mobile Mega Menu Section Component
const MobileMegaMenuSection: React.FC<{ section: NavSection; isActivePage: (label: string) => boolean; onClose: () => void }> = ({ section, isActivePage, onClose }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Box>
      <ListItem 
        onClick={() => setExpanded(!expanded)}
        sx={{
          py: 1.5,
          borderRadius: 1,
          mb: 0.5,
          color: isActivePage(section.label) ? '#059669' : 'inherit',
          fontWeight: isActivePage(section.label) ? 600 : 400,
          backgroundColor: isActivePage(section.label) ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
          transition: 'all 0.2s ease',
          cursor: 'pointer',
          '&:hover': {
            backgroundColor: 'rgba(16, 185, 129, 0.04)',
          }
        }}
      >
        <ListItemText 
          primary={
            <Typography sx={{ 
              fontWeight: isActivePage(section.label) ? 600 : 500,
              fontSize: { xs: '0.95rem', sm: '1rem' }
            }}>
              {section.label}
            </Typography>
          } 
        />
        <ExpandMore sx={{ 
          transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 0.3s ease'
        }} />
      </ListItem>
      
      {expanded && section.megaMenu && (
        <Box sx={{ pl: 2, pb: 1 }}>
          {section.megaMenu.sections.map((subSection, idx) => (
            <Box key={idx} sx={{ mb: 2 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 600,
                  color: '#059669',
                  mb: 1,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                {subSection.title}
              </Typography>
              {subSection.items.map((item, itemIdx) => (
                <ListItem
                  key={itemIdx}
                  component="a"
                  href={item.href}
                  onClick={onClose}
                  sx={{
                    py: 0.75,
                    px: 1,
                    borderRadius: 1,
                    mb: 0.25,
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(16, 185, 129, 0.04)',
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  {item.icon && (
                    <Box sx={{ mr: 1.5, color: '#059669', minWidth: 20 }}>{item.icon}</Box>
                  )}
                  <ListItemText
                    primary={
                      <Typography sx={{ 
                        fontSize: '0.9rem',
                        color: '#475569'
                      }}>
                        {item.title}
                      </Typography>
                    }
                    secondary={item.description && (
                      <Typography sx={{ 
                        fontSize: '0.75rem',
                        color: '#64748b',
                        mt: 0.25
                      }}>
                        {item.description}
                      </Typography>
                    )}
                  />
                </ListItem>
              ))}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

const EnhancedNavigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuAnchor, setMegaMenuAnchor] = useState<null | HTMLElement>(null);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [currentPage, setCurrentPage] = useState<string>('home');


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Detect current page based on URL
  useEffect(() => {
    const path = window.location.pathname;
    if (path.includes('/about')) setCurrentPage('about');
    else if (path.includes('/academics')) setCurrentPage('academics');
    else if (path.includes('/admissions')) setCurrentPage('admissions');
    else if (path.includes('/life')) setCurrentPage('student-life');
    else if (path.includes('/parents')) setCurrentPage('parents');
    else if (path.includes('/alumni')) setCurrentPage('alumni');
    else if (path.includes('/news')) setCurrentPage('news');
    else setCurrentPage('home');
  }, []);

  const navSections: NavSection[] = [
    {
      label: 'About',
      megaMenu: {
        sections: [
          {
            title: 'Our School',
            items: [
              { title: 'Our Story', icon: <School />, href: '/about/story', description: '50+ years of excellence' },
              { title: 'Mission & Vision', icon: <Groups />, href: '/about/mission', description: 'Our core values' },
              { title: 'Leadership Team', icon: <Person />, href: '/about/leadership', description: 'Meet our administrators' },
              { title: 'School Tour', icon: <LocationOn />, href: '/about/tour', description: 'Virtual & in-person tours', badge: 'New' },
            ],
          },
          {
            title: 'Why Choose Us',
            items: [
              { title: 'Academic Excellence', href: '/about/academics', description: '98% university placement' },
              { title: 'Student Life', href: '/about/student-life', description: 'Vibrant school community' },
              { title: 'Achievements', href: '/about/achievements', description: 'Awards & recognitions' },
              { title: 'Alumni Network', href: '/about/alumni', description: 'Global success stories' },
            ],
          },
        ],
        featured: {
          title: 'Virtual Open House',
          description: 'Join us for our monthly virtual open house to learn more about our programs.',
          cta: 'Register Now',
          href: '/events/open-house',
        },
      },
    },
    {
      label: 'Academics',
      megaMenu: {
        sections: [
          {
            title: 'Programs',
            items: [
              { title: 'Junior Secondary', href: '/academics/junior', description: 'Forms 1-3 curriculum' },
              { title: 'Senior Secondary', href: '/academics/senior', description: 'Forms 4-6 curriculum' },
              { title: 'WASSCE Preparation', href: '/academics/wassce', description: 'Exam excellence program', badge: 'Popular' },
              { title: 'Special Programs', href: '/academics/special', description: 'Gifted & talented tracks' },
            ],
          },
          {
            title: 'Departments',
            items: [
              { title: 'Sciences', href: '/academics/sciences', description: 'Physics, Chemistry, Biology' },
              { title: 'Mathematics', href: '/academics/math', description: 'Pure & Applied Mathematics' },
              { title: 'Languages', href: '/academics/languages', description: 'English, French, Local' },
              { title: 'Arts & Humanities', href: '/academics/arts', description: 'History, Literature, Arts' },
            ],
          },
        ],
      },
    },
    {
      label: 'Admissions',
      megaMenu: {
        sections: [
          {
            title: 'Apply',
            items: [
              { title: 'How to Apply', icon: <Description />, href: '/admissions/apply', description: 'Step-by-step guide' },
              { title: 'Requirements', href: '/admissions/requirements', description: 'What you need' },
              { title: 'Tuition & Fees', href: '/admissions/tuition', description: 'Investment in excellence' },
            ],
          },
          {
            title: 'Visit Us',
            items: [
              { title: 'Schedule a Tour', icon: <CalendarMonth />, href: '/admissions/tour', description: 'See our school' },
              { title: 'Open Days', href: '/admissions/open-days', description: 'Upcoming events' },
              { title: 'Contact Admissions', icon: <Phone />, href: '/admissions/contact', description: 'We\'re here to help' },
            ],
          },
        ],
        featured: {
          title: 'Application Deadline',
          description: 'Applications for 2024/2025 academic year are now open. Apply before March 31st.',
          cta: 'Start Application',
          href: '/admissions/apply-now',
        },
      },
    },
    {
      label: 'Student Life',
      megaMenu: {
        sections: [
          {
            title: 'Activities',
            items: [
              { title: 'Clubs & Societies', href: '/life/clubs', description: '30+ active clubs' },
              { title: 'Sports & Athletics', href: '/life/sports', description: 'Championship teams' },
              { title: 'Arts & Culture', href: '/life/arts', description: 'Creative expression' },
              { title: 'Community Service', href: '/life/service', description: 'Making a difference' },
            ],
          },
          {
            title: 'Support',
            items: [
              { title: 'Counseling Services', href: '/life/counseling', description: 'Mental health support' },
              { title: 'Academic Support', href: '/life/tutoring', description: 'Tutoring & mentoring' },
              { title: 'Student Government', href: '/life/government', description: 'Student leadership' },
            ],
          },
        ],
      },
    },
    {
      label: 'Parents',
      href: '/parents',
    },
    {
      label: 'Alumni',
      href: '/alumni',
    },
    {
      label: 'News',
      href: '/news',
    },
  ];

  const handleMegaMenuOpen = (event: React.MouseEvent<HTMLElement>, label: string) => {
    setMegaMenuAnchor(event.currentTarget);
    setActiveMegaMenu(label);
  };

  const handleMegaMenuClose = () => {
    setMegaMenuAnchor(null);
    setActiveMegaMenu(null);
  };

  // Animation variants for mega menu
  const megaMenuVariants = {
    hidden: {
      opacity: 0,
      y: -10,
      scale: 0.98,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: "easeOut" as const,
        staggerChildren: 0.05,
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.98,
      transition: {
        duration: 0.15,
        ease: "easeIn" as const
      }
    }
  };

  const menuItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.2, ease: "easeOut" as const }
    }
  };

  const isActivePage = (label: string) => {
    const pageMap: { [key: string]: string } = {
      'About': 'about',
      'Academics': 'academics', 
      'Admissions': 'admissions',
      'Student Life': 'student-life',
      'Parents': 'parents',
      'Alumni': 'alumni',
      'News': 'news'
    };
    return pageMap[label] === currentPage;
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={scrolled ? 4 : 0}
        sx={{
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          transition: 'all 0.3s ease',
          borderBottom: scrolled ? 'none' : '1px solid rgba(0, 0, 0, 0.08)',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar 
            sx={{ 
              py: { xs: 1, md: 1.5 },
              minHeight: { xs: '64px', md: '72px' },
              gap: { xs: 1, md: 2 }
            }}
          >
            {/* Logo */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 1.5, md: 2 },
                flexGrow: { xs: 1, md: 0 },
                mr: { xs: 0, md: 4 },
                minWidth: { xs: 'auto', md: '180px' },
                flexShrink: 0
              }}
            >
              <Box
                component="img"
                src="/assets/logo wamagriso.jpeg"
                alt="Wamagriso School Logo"
                sx={{
                  height: { xs: 32, md: 36 },
                  width: { xs: 32, md: 36 },
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  color: '#10b981',
                  fontFamily: '"Poppins", sans-serif',
                  fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                  display: 'block'
                }}
              >
                Wamagriso
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ 
              flexGrow: 1, 
              display: { xs: 'none', md: 'flex' }, 
              gap: { md: 0.5, lg: 1 },
              justifyContent: 'center',
              alignItems: 'center'
            }}>
              {navSections.map((section) => (
                <Box key={section.label}>
                  {section.megaMenu ? (
                    <Button
                      onMouseEnter={(e) => handleMegaMenuOpen(e, section.label)}
                      endIcon={<ExpandMore />}
                      sx={{
                        color: isActivePage(section.label) ? '#059669' : '#475569',
                        fontWeight: isActivePage(section.label) ? 600 : 500,
                        textTransform: 'none',
                        px: { md: 1.5, lg: 2 },
                        py: 1.5,
                        fontSize: { md: '0.875rem', lg: '0.9rem' },
                        minWidth: 'auto',
                        whiteSpace: 'nowrap',
                        position: 'relative',
                        backgroundColor: 'transparent',
                        boxShadow: 'none',
                        '&:hover': {
                          backgroundColor: 'transparent',
                          color: '#059669',
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: 0,
                          left: '50%',
                          width: isActivePage(section.label) ? '80%' : '0%',
                          height: '2px',
                          backgroundColor: '#059669',
                          transform: 'translateX(-50%)',
                          transition: 'width 0.3s ease',
                        },
                        '&:hover::after': {
                          width: '80%',
                        },
                      }}
                    >
                      {section.label}
                    </Button>
                  ) : (
                    <Button
                      href={section.href}
                      sx={{
                        color: isActivePage(section.label) ? '#059669' : '#475569',
                        fontWeight: isActivePage(section.label) ? 600 : 500,
                        textTransform: 'none',
                        px: { md: 1.5, lg: 2 },
                        py: 1.5,
                        fontSize: { md: '0.875rem', lg: '0.9rem' },
                        minWidth: 'auto',
                        whiteSpace: 'nowrap',
                        position: 'relative',
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: 0,
                          left: '50%',
                          width: isActivePage(section.label) ? '80%' : '0%',
                          height: '2px',
                          backgroundColor: '#059669',
                          transform: 'translateX(-50%)',
                          transition: 'width 0.3s ease',
                        },
                        '&:hover': {
                          color: '#059669',
                          backgroundColor: 'rgba(30, 64, 175, 0.04)',
                          '&::after': {
                            width: '80%',
                          },
                        },
                      }}
                    >
                      {section.label}
                    </Button>
                  )}
                </Box>
              ))}
            </Box>

            {/* CTA Buttons */}
            <Box sx={{ 
              display: { xs: 'none', md: 'flex' }, 
              gap: { md: 1.5, lg: 2 },
              ml: 'auto',
              minWidth: { md: 'auto', lg: '200px' },
              justifyContent: 'flex-end'
            }}>
              <Button
                variant="outlined"
                startIcon={<CalendarMonth />}
                sx={{
                  borderColor: '#059669',
                  color: '#059669',
                  textTransform: 'none',
                  fontWeight: 600,
                  px: { md: 1.5, lg: 2 },
                  py: 0.75,
                  fontSize: { md: '0.75rem', lg: '0.8rem' },
                  minHeight: '36px',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    borderColor: '#1e3a8a',
                    backgroundColor: 'rgba(30, 64, 175, 0.04)',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 4px 12px rgba(30, 64, 175, 0.2)',
                  },
                }}
              >
                Schedule Visit
              </Button>
              <Button
                variant="contained"
                endIcon={<ArrowForward />}
                sx={{
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  textTransform: 'none',
                  fontWeight: 600,
                  px: { md: 1.5, lg: 2 },
                  py: 0.75,
                  fontSize: { md: '0.75rem', lg: '0.8rem' },
                  minHeight: '36px',
                  boxShadow: '0 4px 14px rgba(37, 99, 235, 0.25)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #059669 0%, #1e3a8a 100%)',
                    boxShadow: '0 6px 20px rgba(37, 99, 235, 0.35)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Apply Now
              </Button>
            </Box>

            {/* Mobile Menu Button */}
            <IconButton
              sx={{ 
                display: { md: 'none' }, 
                color: '#059669',
                ml: 'auto',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.1)',
                  backgroundColor: 'rgba(30, 64, 175, 0.1)',
                }
              }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <Close /> : <MenuIcon />}
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mega Menu Dropdown with Framer Motion */}
      <AnimatePresence>
        {activeMegaMenu && (
          <Menu
            anchorEl={megaMenuAnchor}
            open={Boolean(megaMenuAnchor)}
            onClose={handleMegaMenuClose}
            TransitionProps={{
              timeout: 0,
            }}
            PaperProps={{
              sx: {
                mt: 2,
                borderRadius: 2,
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                minWidth: { md: 600, lg: 800 },
                maxWidth: { md: 800, lg: 1200 },
                width: '90vw',
                maxHeight: '80vh',
                overflow: 'auto',
                border: 'none',
                background: 'rgba(255, 255, 255, 0.98)',
                backdropFilter: 'blur(20px)',
              },
            }}

          >
            <motion.div
              variants={megaMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {activeMegaMenu && navSections.find(s => s.label === activeMegaMenu)?.megaMenu && (
                <Box sx={{ p: { xs: 2, md: 4 } }}>
                  <Grid container spacing={{ xs: 2, md: 4 }}>
                    {navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.sections.map((section, idx) => (
                      <Grid item xs={12} md={4} key={idx}>
                        <motion.div variants={menuItemVariants}>
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 700,
                              color: '#1e293b',
                              mb: 2,
                              textTransform: 'uppercase',
                              letterSpacing: 1,
                              fontSize: { xs: '0.7rem', md: '0.75rem' },
                            }}
                          >
                            {section.title}
                          </Typography>
                          <List dense>
                            {section.items.map((item, itemIdx) => (
                              <motion.div
                                key={item.title}
                                variants={menuItemVariants}
                                initial="hidden"
                                animate="visible"
                                transition={{ delay: itemIdx * 0.03 }}
                              >
                                <ListItem
                                  component="a"
                                  href={item.href}
                                  sx={{
                                    borderRadius: 1,
                                    mb: 0.5,
                                    px: { xs: 1, md: 1.5 },
                                    py: { xs: 0.5, md: 1 },
                                    transition: 'all 0.2s ease',
                                    '&:hover': {
                                      backgroundColor: 'rgba(30, 64, 175, 0.04)',
                                      transform: 'translateX(4px)',
                                    },
                                  }}
                                >
                                  {item.icon && (
                                    <Box sx={{ mr: 2, color: '#059669' }}>{item.icon}</Box>
                                  )}
                                  <ListItemText
                                    primary={
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Typography
                                          sx={{ 
                                            fontWeight: 600, 
                                            color: '#1e293b', 
                                            fontSize: { xs: '0.85rem', md: '0.95rem' },
                                            lineHeight: 1.3
                                          }}
                                        >
                                          {item.title}
                                        </Typography>
                                        {item.badge && (
                                          <Chip
                                            label={item.badge}
                                            size="small"
                                            sx={{
                                              height: 18,
                                              fontSize: '0.65rem',
                                              backgroundColor: '#fef3c7',
                                              color: '#92400e',
                                            }}
                                          />
                                        )}
                                      </Box>
                                    }
                                    secondary={
                                      <Typography
                                        sx={{ 
                                          color: '#64748b', 
                                          fontSize: { xs: '0.75rem', md: '0.85rem' },
                                          lineHeight: 1.4
                                        }}
                                      >
                                        {item.description}
                                      </Typography>
                                    }
                                  />
                                </ListItem>
                              </motion.div>
                            ))}
                          </List>
                        </motion.div>
                      </Grid>
                    ))}
                    
                    {/* Featured Section */}
                    {navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.featured && (
                      <Grid item xs={12}>
                        <Box>
                          <Divider sx={{ my: 2 }} />
                          <Paper
                            elevation={0}
                            sx={{
                              p: { xs: 2, md: 3 },
                              background: 'linear-gradient(135deg, #f0fdf4 0%, #e0f7fa 100%)',
                              borderRadius: 2,
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                transform: 'translateY(-2px)',
                                boxShadow: '0 8px 25px rgba(30, 64, 175, 0.15)',
                              }
                            }}
                          >
                            <Grid container alignItems="center" spacing={2}>
                              <Grid item xs={12} md={9}>
                                <Typography 
                                  variant="h6" 
                                  sx={{ 
                                    fontWeight: 700, 
                                    color: '#059669', 
                                    mb: 1,
                                    fontSize: { xs: '1rem', md: '1.25rem' }
                                  }}
                                >
                                  {navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.featured?.title}
                                </Typography>
                                <Typography 
                                  variant="body2" 
                                  sx={{ 
                                    color: '#475569',
                                    fontSize: { xs: '0.8rem', md: '0.875rem' }
                                  }}
                                >
                                  {navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.featured?.description}
                                </Typography>
                              </Grid>
                              <Grid item xs={12} md={3}>
                                <Button
                                  variant="contained"
                                  fullWidth
                                  endIcon={<ArrowForward />}
                                  href={navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.featured?.href}
                                  sx={{
                                    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                    textTransform: 'none',
                                    fontWeight: 600,
                                    py: 1,
                                    fontSize: { xs: '0.8rem', md: '0.875rem' },
                                    transition: 'all 0.3s ease',
                                    '&:hover': {
                                      transform: 'translateY(-2px)',
                                      boxShadow: '0 6px 20px rgba(37, 99, 235, 0.3)',
                                    }
                                  }}
                                >
                                  {navSections.find(s => s.label === activeMegaMenu)?.megaMenu?.featured?.cta}
                                </Button>
                              </Grid>
                            </Grid>
                          </Paper>
                        </Box>
                      </Grid>
                    )}
                  </Grid>
                </Box>
              )}
            </motion.div>
          </Menu>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: { 
            width: { xs: '100%', sm: '85%' }, 
            maxWidth: 400,
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: { xs: '100%', sm: '85%' },
              maxWidth: 400
            }
          }
        }}
      >
        <Box sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 3,
            pb: 2,
            borderBottom: '1px solid rgba(0,0,0,0.1)'
          }}>
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 700,
                fontSize: { xs: '1.1rem', sm: '1.25rem' }
              }}
            >
              Menu
            </Typography>
            <IconButton onClick={() => setMobileOpen(false)}>
              <Close />
            </IconButton>
          </Box>
          <List sx={{ mb: 3 }}>
            {navSections.map((section) => (
              <Box key={section.label}>
                {section.megaMenu ? (
                  <MobileMegaMenuSection section={section} isActivePage={isActivePage} onClose={() => setMobileOpen(false)} />
                ) : (
                  <ListItem 
                    component="a" 
                    href={section.href || '#'}
                    onClick={() => setMobileOpen(false)}
                    sx={{
                      py: 1.5,
                      borderRadius: 1,
                      mb: 0.5,
                      color: isActivePage(section.label) ? '#059669' : 'inherit',
                      fontWeight: isActivePage(section.label) ? 600 : 400,
                      backgroundColor: isActivePage(section.label) ? 'rgba(16, 185, 129, 0.08)' : 'transparent',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        backgroundColor: 'rgba(16, 185, 129, 0.04)',
                      }
                    }}
                  >
                    <ListItemText 
                      primary={
                        <Typography sx={{ 
                          fontWeight: isActivePage(section.label) ? 600 : 500,
                          fontSize: { xs: '0.95rem', sm: '1rem' }
                        }}>
                          {section.label}
                        </Typography>
                      } 
                    />
                  </ListItem>
                )}
              </Box>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 2,
            pt: 1
          }}>
            <Button 
              variant="outlined" 
              fullWidth 
              startIcon={<CalendarMonth />}
              sx={{
                py: 1.5,
                fontSize: { xs: '0.9rem', sm: '1rem' },
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 4px 12px rgba(30, 64, 175, 0.2)',
                }
              }}
            >
              Schedule Visit
            </Button>
            <Button 
              variant="contained" 
              fullWidth 
              endIcon={<ArrowForward />}
              sx={{
                py: 1.5,
                fontSize: { xs: '0.9rem', sm: '1rem' },
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(37, 99, 235, 0.3)',
                }
              }}
            >
              Apply Now
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Spacer for fixed navbar */}
      <Toolbar sx={{ mb: 0 }} />
    </>
  );
};

export default EnhancedNavigation;
import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Button,

  Divider,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  YouTube,
  Email,
  Phone,
  LocationOn,
  Download,
  School,
  CalendarMonth,
  Groups,
  Assignment,
  LocalLibrary,
  EmojiEvents,

  CheckCircle,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

interface FooterLink {
  label: string;
  href: string;
  isNew?: boolean;
  isExternal?: boolean;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

interface QuickResource {
  title: string;
  icon: React.ReactNode;
  href: string;
  description: string;
}

const EnhancedFooter: React.FC = () => {
  const footerSections: FooterSection[] = [
    {
      title: 'About',
      links: [
        { label: 'Our Story', href: '/about/story' },
        { label: 'Mission & Vision', href: '/about/mission' },
        { label: 'Leadership', href: '/about/leadership' },
        { label: 'Board of Directors', href: '/about/board' },
        { label: 'Accreditation', href: '/about/accreditation' },
        { label: 'Annual Report', href: '/about/report', isNew: true },
      ],
    },
    {
      title: 'Academics',
      links: [
        { label: 'Programs', href: '/academics/programs' },
        { label: 'Curriculum', href: '/academics/curriculum' },
        { label: 'Faculty', href: '/academics/faculty' },
        { label: 'Academic Calendar', href: '/academics/calendar' },
        { label: 'Library', href: '/academics/library' },
        { label: 'Research', href: '/academics/research' },
      ],
    },
    {
      title: 'Admissions',
      links: [
        { label: 'Apply Now', href: '/admissions/apply' },
        { label: 'Requirements', href: '/admissions/requirements' },
        { label: 'Tuition & Fees', href: '/admissions/tuition' },
        { label: 'Financial Aid', href: '/admissions/aid' },
        { label: 'Visit School', href: '/admissions/visit' },
        { label: 'FAQ', href: '/admissions/faq' },
      ],
    },
    {
      title: 'Student Life',
      links: [
        { label: 'Clubs & Activities', href: '/life/clubs' },
        { label: 'Athletics', href: '/life/athletics' },
        { label: 'Student Government', href: '/life/government' },
        { label: 'Boarding Life', href: '/life/boarding' },
        { label: 'Health Services', href: '/life/health' },
        { label: 'Counseling', href: '/life/counseling' },
      ],
    },
  ];

  const quickResources: QuickResource[] = [
    {
      title: 'Parent Portal',
      icon: <Groups />,
      href: '/portal/parents',
      description: 'Access grades, schedules, and communicate with teachers',
    },
    {
      title: 'Student Portal',
      icon: <Assignment />,
      href: '/portal/students',
      description: 'Check assignments, resources, and academic progress',
    },
    {
      title: 'School Calendar',
      icon: <CalendarMonth />,
      href: '/calendar',
      description: 'View all upcoming events, holidays, and important dates',
    },
    {
      title: 'Library Resources',
      icon: <LocalLibrary />,
      href: '/library',
      description: 'Access digital library, research databases, and e-books',
    },
  ];

  const socialLinks = [
    { icon: <Facebook />, href: 'https://facebook.com/wamagriso', label: 'Facebook' },
    { icon: <Twitter />, href: 'https://twitter.com/wamagriso', label: 'Twitter' },
    { icon: <Instagram />, href: 'https://instagram.com/wamagriso', label: 'Instagram' },
    { icon: <LinkedIn />, href: 'https://linkedin.com/school/wamagriso', label: 'LinkedIn' },
    { icon: <YouTube />, href: 'https://youtube.com/wamagriso', label: 'YouTube' },
  ];

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#0f172a',
        color: 'white',
        pt: 8,
        pb: 4,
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
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>


        {/* Quick Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 3,
              color: '#cbd5e1',
            }}
          >
            Quick Resources
          </Typography>
          <Grid container spacing={2} sx={{ mb: 6 }}>
            {quickResources.map((resource, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Box
                  component={Link}
                  href={resource.href}
                  sx={{
                    display: 'block',
                    p: 2,
                    borderRadius: 2,
                    backgroundColor: 'rgba(30, 41, 59, 0.5)',
                    border: '1px solid rgba(71, 85, 105, 0.3)',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(30, 41, 59, 0.8)',
                      borderColor: '#10b981',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Box sx={{ color: '#34d399', mr: 2 }}>
                      {resource.icon}
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {resource.title}
                    </Typography>
                  </Box>
                  <Typography
                    variant="caption"
                    sx={{
                      color: '#94a3b8',
                      display: 'block',
                    }}
                  >
                    {resource.description}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        <Divider sx={{ borderColor: 'rgba(71, 85, 105, 0.3)', mb: 6 }} />

        {/* Main Footer Links */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* School Info */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Box
                  component="img"
                  src="/assets/logo wamagriso.jpeg"
                  alt="Wamagriso School Logo"
                  sx={{
                    height: 48,
                    width: 48,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    mr: 2,
                  }}
                />
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    color: '#10b981',
                    fontFamily: '"Poppins", sans-serif',
                  }}
                >
                  Wamagriso School
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: '#94a3b8',
                  mb: 3,
                  lineHeight: 1.7,
                }}
              >
                Empowering students with excellence in education, character development, 
                and leadership skills for over 50 years. Building tomorrow's leaders today.
              </Typography>
              
              {/* Contact Info */}
              <List dense>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <LocationOn sx={{ color: '#34d399', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="123 Education Boulevard, Freetown, Sierra Leone"
                    primaryTypographyProps={{
                      sx: { fontSize: '0.875rem', color: '#cbd5e1' }
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Phone sx={{ color: '#34d399', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="+232 XX XXX XXXX"
                    primaryTypographyProps={{
                      sx: { fontSize: '0.875rem', color: '#cbd5e1' }
                    }}
                  />
                </ListItem>
                <ListItem sx={{ px: 0 }}>
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Email sx={{ color: '#34d399', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary="info@wamagriso.edu.sl"
                    primaryTypographyProps={{
                      sx: { fontSize: '0.875rem', color: '#cbd5e1' }
                    }}
                  />
                </ListItem>
              </List>

              {/* Social Links */}
              <Box sx={{ display: 'flex', gap: 1, mt: 3 }}>
                {socialLinks.map((social, index) => (
                  <IconButton
                    key={index}
                    component="a"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    sx={{
                      color: '#64748b',
                      backgroundColor: 'rgba(71, 85, 105, 0.2)',
                      '&:hover': {
                        color: '#34d399',
                        backgroundColor: 'rgba(96, 165, 250, 0.1)',
                      },
                    }}
                  >
                    {social.icon}
                  </IconButton>
                ))}
              </Box>
            </motion.div>
          </Grid>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <Grid item xs={6} sm={4} md={2} key={sectionIndex}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
                viewport={{ once: true }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: '#e2e8f0',
                    mb: 2,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                    fontSize: '0.75rem',
                  }}
                >
                  {section.title}
                </Typography>
                <List dense>
                  {section.links.map((link, linkIndex) => (
                    <ListItem key={linkIndex} sx={{ px: 0, py: 0.5 }}>
                      <Link
                        href={link.href}
                        sx={{
                          color: '#94a3b8',
                          textDecoration: 'none',
                          fontSize: '0.875rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1,
                          transition: 'color 0.3s ease',
                          '&:hover': {
                            color: '#34d399',
                          },
                        }}
                      >
                        {link.label}
                        {link.isNew && (
                          <Chip
                            label="NEW"
                            size="small"
                            sx={{
                              height: 16,
                              fontSize: '0.65rem',
                              backgroundColor: '#10b981',
                              color: 'white',
                            }}
                          />
                        )}
                      </Link>
                    </ListItem>
                  ))}
                </List>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Downloads Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              p: 3,
              mb: 6,
              borderRadius: 2,
              backgroundColor: 'rgba(30, 41, 59, 0.5)',
              border: '1px solid rgba(71, 85, 105, 0.3)',
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  Important Documents & Resources
                </Typography>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                  Download essential forms, guides, and information packets
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: { md: 'flex-end' } }}>
                  <Button
                    size="small"
                    startIcon={<Download />}
                    sx={{
                      color: '#34d399',
                      borderColor: 'rgba(96, 165, 250, 0.3)',
                      textTransform: 'none',
                    }}
                    variant="outlined"
                  >
                    Admission Guide
                  </Button>
                  <Button
                    size="small"
                    startIcon={<Download />}
                    sx={{
                      color: '#34d399',
                      borderColor: 'rgba(96, 165, 250, 0.3)',
                      textTransform: 'none',
                    }}
                    variant="outlined"
                  >
                    School Handbook
                  </Button>
                  <Button
                    size="small"
                    startIcon={<Download />}
                    sx={{
                      color: '#34d399',
                      borderColor: 'rgba(96, 165, 250, 0.3)',
                      textTransform: 'none',
                    }}
                    variant="outlined"
                  >
                    Academic Calendar
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </motion.div>

        <Divider sx={{ borderColor: 'rgba(71, 85, 105, 0.3)', mb: 4 }} />

        {/* Bottom Footer */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#64748b' }}>
            © 2024 Wamagriso School. All rights reserved.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Link
              href="/privacy"
              sx={{
                color: '#64748b',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: '#94a3b8',
                },
              }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              sx={{
                color: '#64748b',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: '#94a3b8',
                },
              }}
            >
              Terms of Use
            </Link>
            <Link
              href="/accessibility"
              sx={{
                color: '#64748b',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: '#94a3b8',
                },
              }}
            >
              Accessibility
            </Link>
            <Link
              href="/sitemap"
              sx={{
                color: '#64748b',
                textDecoration: 'none',
                fontSize: '0.875rem',
                '&:hover': {
                  color: '#94a3b8',
                },
              }}
            >
              Sitemap
            </Link>
          </Box>
        </Box>

        {/* Accreditation Badges */}
        <Box
          sx={{
            display: 'flex',
            gap: 3,
            mt: 4,
            pt: 4,
            borderTop: '1px solid rgba(71, 85, 105, 0.3)',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="caption" sx={{ color: '#64748b', mr: 2 }}>
            Accredited by:
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Chip
              icon={<CheckCircle sx={{ fontSize: 16 }} />}
              label="WAEC Certified"
              size="small"
              sx={{
                backgroundColor: 'rgba(96, 165, 250, 0.1)',
                color: '#34d399',
                fontWeight: 600,
              }}
            />
            <Chip
              icon={<EmojiEvents sx={{ fontSize: 16 }} />}
              label="Excellence Award 2024"
              size="small"
              sx={{
                backgroundColor: 'rgba(251, 191, 36, 0.1)',
                color: '#fbbf24',
                fontWeight: 600,
              }}
            />
            <Chip
              icon={<School sx={{ fontSize: 16 }} />}
              label="ISO 9001:2015"
              size="small"
              sx={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                color: '#10b981',
                fontWeight: 600,
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default EnhancedFooter;
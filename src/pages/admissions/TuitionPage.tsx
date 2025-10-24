import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,

  Button,

  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,

} from '@mui/material';
import {
  School,
  AttachMoney,
  CheckCircle,



  Phone,
  Email,

  EmojiEvents,
  Groups,
  Computer,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import EnhancedNavigation from '../../components/EnhancedNavigation';
import EnhancedFooter from '../../components/EnhancedFooter';

interface TuitionInfo {
  grade: string;
  annualTuition: number;
  termlyTuition: number;
  registration: number;
  development: number;
  total: number;
}

interface FeeItem {
  category: string;
  item: string;
  amount: number;
  frequency: string;
  description: string;
}

const TuitionPage: React.FC = () => {
  const [selectedGrade, setSelectedGrade] = useState('Grade 7');

  const tuitionData: TuitionInfo[] = [
    {
      grade: 'Grade 7',
      annualTuition: 1200000,
      termlyTuition: 400000,
      registration: 150000,
      development: 200000,
      total: 1550000,
    },
    {
      grade: 'Grade 8',
      annualTuition: 1300000,
      termlyTuition: 433333,
      registration: 150000,
      development: 200000,
      total: 1650000,
    },
    {
      grade: 'Grade 9',
      annualTuition: 1400000,
      termlyTuition: 466667,
      registration: 150000,
      development: 200000,
      total: 1750000,
    },
    {
      grade: 'Grade 10',
      annualTuition: 1500000,
      termlyTuition: 500000,
      registration: 150000,
      development: 200000,
      total: 1850000,
    },
    {
      grade: 'Grade 11',
      annualTuition: 1600000,
      termlyTuition: 533333,
      registration: 150000,
      development: 200000,
      total: 1950000,
    },
    {
      grade: 'Grade 12',
      annualTuition: 1700000,
      termlyTuition: 566667,
      registration: 150000,
      development: 200000,
      total: 2050000,
    },
  ];

  const additionalFees: FeeItem[] = [
    {
      category: 'Academic',
      item: 'Textbooks',
      amount: 150000,
      frequency: 'Annual',
      description: 'Core subject textbooks and workbooks',
    },
    {
      category: 'Academic',
      item: 'Examination Fees',
      amount: 75000,
      frequency: 'Per Exam',
      description: 'WASSCE and internal examination fees',
    },
    {
      category: 'Academic',
      item: 'Laboratory Fees',
      amount: 50000,
      frequency: 'Annual',
      description: 'Science laboratory materials and equipment',
    },
    {
      category: 'Technology',
      item: 'Computer Lab Access',
      amount: 30000,
      frequency: 'Annual',
      description: 'Access to computer laboratory and software',
    },
    {
      category: 'Technology',
      item: 'Digital Learning Platform',
      amount: 25000,
      frequency: 'Annual',
      description: 'Online learning resources and platforms',
    },
    {
      category: 'Activities',
      item: 'Sports & Athletics',
      amount: 40000,
      frequency: 'Annual',
      description: 'Sports equipment and athletic programs',
    },
    {
      category: 'Activities',
      item: 'Arts & Culture',
      amount: 35000,
      frequency: 'Annual',
      description: 'Art supplies and cultural activities',
    },
    {
      category: 'Activities',
      item: 'Field Trips',
      amount: 60000,
      frequency: 'Annual',
      description: 'Educational field trips and excursions',
    },
    {
      category: 'Services',
      item: 'Library Access',
      amount: 20000,
      frequency: 'Annual',
      description: 'Library resources and digital access',
    },
    {
      category: 'Services',
      item: 'Counseling Services',
      amount: 15000,
      frequency: 'Annual',
      description: 'Student counseling and support services',
    },
    {
      category: 'Services',
      item: 'Health Services',
      amount: 25000,
      frequency: 'Annual',
      description: 'Basic health services and first aid',
    },
    {
      category: 'Services',
      item: 'Transportation',
      amount: 100000,
      frequency: 'Annual',
      description: 'School bus transportation (optional)',
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-SL', {
      style: 'currency',
      currency: 'SLL',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Academic': '#3b82f6',
      'Technology': '#10b981',
      'Activities': '#8b5cf6',
      'Services': '#f59e0b',
    };
    return colors[category] || '#64748b';
  };

  const selectedGradeData = tuitionData.find(grade => grade.grade === selectedGrade) || tuitionData[0];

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
                Tuition & Fees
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
                Transparent pricing for quality education. Invest in your child's future with our comprehensive fee structure.
              </Typography>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Value Proposition */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            {[
              { 
                title: 'Quality Education', 
                description: 'Comprehensive curriculum with experienced teachers',
                icon: <School />,
                color: '#3b82f6'
              },
              { 
                title: 'Modern Facilities', 
                description: 'State-of-the-art classrooms, labs, and technology',
                icon: <Computer />,
                color: '#10b981'
              },
              { 
                title: 'Extracurricular Activities', 
                description: 'Sports, arts, and community service programs',
                icon: <Groups />,
                color: '#8b5cf6'
              },
              { 
                title: 'Academic Excellence', 
                description: '95% university placement rate and WASSCE success',
                icon: <EmojiEvents />,
                color: '#f59e0b'
              },
            ].map((value, index) => (
              <Grid item xs={12} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Paper
                    sx={{
                      p: 3,
                      textAlign: 'center',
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
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${value.color}20`,
                        color: value.color,
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      {value.icon}
                    </Box>
                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 700,
                        color: '#1e293b',
                        mb: 2,
                      }}
                    >
                      {value.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#64748b',
                        lineHeight: 1.6,
                      }}
                    >
                      {value.description}
                    </Typography>
                  </Paper>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Tuition Calculator */}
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
              Tuition Calculator
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Select a grade level to see detailed tuition breakdown
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {/* Grade Selection */}
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 4,
                  borderRadius: 3,
                  border: '1px solid #e2e8f0',
                  backgroundColor: 'white',
                  height: 'fit-content',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#1e293b', mb: 3 }}>
                  Select Grade Level
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {tuitionData.map((grade) => (
                    <Button
                      key={grade.grade}
                      variant={selectedGrade === grade.grade ? 'contained' : 'outlined'}
                      onClick={() => setSelectedGrade(grade.grade)}
                      sx={{
                        justifyContent: 'flex-start',
                        textTransform: 'none',
                        fontWeight: 600,
                        backgroundColor: selectedGrade === grade.grade ? '#10b981' : 'transparent',
                        borderColor: selectedGrade === grade.grade ? '#10b981' : '#e2e8f0',
                        color: selectedGrade === grade.grade ? 'white' : '#64748b',
                        '&:hover': {
                          backgroundColor: selectedGrade === grade.grade ? '#059669' : '#f8fafc',
                          borderColor: '#10b981',
                        },
                      }}
                    >
                      {grade.grade}
                    </Button>
                  ))}
                </Box>
              </Paper>
            </Grid>

            {/* Tuition Breakdown */}
            <Grid item xs={12} md={8}>
              <motion.div
                key={selectedGrade}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Paper
                  sx={{
                    p: 4,
                    borderRadius: 3,
                    border: '1px solid #e2e8f0',
                    backgroundColor: 'white',
                  }}
                >
                  <Typography variant="h5" sx={{ fontWeight: 700, color: '#1e293b', mb: 3 }}>
                    {selectedGrade} Tuition Breakdown
                  </Typography>

                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>Fee Type</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#1e293b' }}>Amount</TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>Frequency</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        <TableRow>
                          <TableCell>Annual Tuition</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#10b981' }}>
                            {formatCurrency(selectedGradeData.annualTuition)}
                          </TableCell>
                          <TableCell>Annual</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Termly Tuition</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#10b981' }}>
                            {formatCurrency(selectedGradeData.termlyTuition)}
                          </TableCell>
                          <TableCell>Per Term (3 terms)</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Registration Fee</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#10b981' }}>
                            {formatCurrency(selectedGradeData.registration)}
                          </TableCell>
                          <TableCell>One-time</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell>Development Fee</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 600, color: '#10b981' }}>
                            {formatCurrency(selectedGradeData.development)}
                          </TableCell>
                          <TableCell>Annual</TableCell>
                        </TableRow>
                        <TableRow sx={{ backgroundColor: '#f8fafc' }}>
                          <TableCell sx={{ fontWeight: 700, color: '#1e293b' }}>Total Annual Cost</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 700, color: '#10b981', fontSize: '1.1rem' }}>
                            {formatCurrency(selectedGradeData.total)}
                          </TableCell>
                          <TableCell sx={{ fontWeight: 600, color: '#1e293b' }}>Annual</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <Box sx={{ mt: 3, p: 3, backgroundColor: '#f8fafc', borderRadius: 2 }}>
                    <Typography variant="body2" sx={{ color: '#64748b', textAlign: 'center' }}>
                      <strong>Payment Options:</strong> Annual payment (5% discount) or termly payments. 
                      Registration and development fees are due upon enrollment.
                    </Typography>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Additional Fees */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: '#f8fafc' }}>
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
              Additional Fees
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#64748b',
                textAlign: 'center',
                fontWeight: 400,
              }}
            >
              Optional fees for enhanced educational experiences
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {['Academic', 'Technology', 'Activities', 'Services'].map((category) => (
              <Grid item xs={12} md={6} key={category}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: 3,
                      border: '1px solid #e2e8f0',
                      backgroundColor: 'white',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
                        borderColor: '#10b981',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: `${getCategoryColor(category)}20`,
                            color: getCategoryColor(category),
                          }}
                        >
                          <AttachMoney />
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: 700,
                            color: '#1e293b',
                          }}
                        >
                          {category} Fees
                        </Typography>
                      </Box>

                      <List dense>
                        {additionalFees
                          .filter(fee => fee.category === category)
                          .map((fee, index) => (
                            <ListItem key={index} sx={{ py: 1, px: 0 }}>
                              <ListItemIcon sx={{ minWidth: 24 }}>
                                <CheckCircle sx={{ fontSize: 16, color: '#10b981' }} />
                              </ListItemIcon>
                              <ListItemText
                                primary={
                                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="body2" sx={{ color: '#1e293b', fontWeight: 600 }}>
                                      {fee.item}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                                      {formatCurrency(fee.amount)}
                                    </Typography>
                                  </Box>
                                }
                                secondary={
                                  <Box>
                                    <Typography variant="caption" sx={{ color: '#64748b' }}>
                                      {fee.frequency}
                                    </Typography>
                                    <Typography variant="body2" sx={{ color: '#64748b', fontSize: '0.9rem' }}>
                                      {fee.description}
                                    </Typography>
                                  </Box>
                                }
                              />
                            </ListItem>
                          ))}
                      </List>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Payment Information */}
      <Box sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Paper
              sx={{
                p: { xs: 4, md: 6 },
                borderRadius: 3,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                textAlign: 'center',
                color: 'white',
              }}
            >
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 700,
                  mb: 2,
                  fontSize: { xs: '1.75rem', md: '2.25rem' },
                }}
              >
                Payment Information
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  mb: 4,
                  opacity: 0.95,
                  maxWidth: 600,
                  mx: 'auto',
                  fontWeight: 400,
                }}
              >
                Flexible payment options to make quality education accessible. Contact our finance office for personalized payment plans.
              </Typography>
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                justifyContent: 'center', 
                flexWrap: 'wrap',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
              }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Phone />}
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
                  Call Finance Office
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<Email />}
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
                  Email: finance@wamagriso.edu
                </Button>
              </Box>
            </Paper>
          </motion.div>
        </Container>
      </Box>

      <EnhancedFooter />
    </>
  );
};

export default TuitionPage;

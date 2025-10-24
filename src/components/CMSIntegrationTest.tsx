import React from 'react';
import { Box, Container, Typography, Paper, CircularProgress, Alert } from '@mui/material';
import { useContent } from '../contexts/ContentContext';

const CMSIntegrationTest: React.FC = () => {
  const { 
    facultyContent, 
    newsEventsContent, 
    loading, 
    error,
    refreshContent 
  } = useContent();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        🧪 CMS Integration Test
      </Typography>
      
      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <button onClick={refreshContent}>
          🔄 Refresh Content
        </button>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
        {/* Faculty Content */}
        <Paper sx={{ p: 3, flex: 1, minWidth: 300 }}>
          <Typography variant="h6" gutterBottom>
            👥 Faculty Content
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {facultyContent ? `Members: ${facultyContent.members?.length || 0}` : 'No data'}
          </Typography>
          <pre style={{ fontSize: '12px', overflow: 'auto', maxHeight: '400px' }}>
            {JSON.stringify(facultyContent, null, 2)}
          </pre>
        </Paper>

        {/* News Events Content */}
        <Paper sx={{ p: 3, flex: 1, minWidth: 300 }}>
          <Typography variant="h6" gutterBottom>
            📰 News Events Content
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {newsEventsContent ? `News: ${newsEventsContent.news?.length || 0}, Events: ${newsEventsContent.events?.length || 0}` : 'No data'}
          </Typography>
          <pre style={{ fontSize: '12px', overflow: 'auto', maxHeight: '400px' }}>
            {JSON.stringify(newsEventsContent, null, 2)}
          </pre>
        </Paper>
      </Box>
    </Container>
  );
};

export default CMSIntegrationTest;

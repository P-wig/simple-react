import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, Box, Grid } from '@mui/material';
import HardwareSet from './HardwareSet';

const ProjectCard = ({ project }) => {
  const [isJoined, setIsJoined] = useState(false);

  const handleJoinLeave = () => {
    setIsJoined(!isJoined);
  };

  return (
    <Card sx={{ width: '100%', p: 2, mb: 2 }}>
      <CardContent sx={{ p: 3 }}>
        <Grid container spacing={4} alignItems="flex-start">
          <Grid item xs={12} sm={4} md={3}>
            <Box sx={{ minHeight: '100px' }}>
              <Typography variant="h6" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
                {project.name}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontWeight: 'medium' }}>
                Authorized Users:
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4 }}>
                {project.users.join(', ')}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={7}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pl: { sm: 2 } }}>
              {project.hardwareSets.map(hwSet => (
                <HardwareSet 
                  key={hwSet.id} 
                  projectId={project.id}
                  hardwareSet={hwSet}
                  isJoined={isJoined}
                />
              ))}
            </Box>
          </Grid>

          <Grid item xs={12} sm={2} md={2}>
            <Box sx={{ display: 'flex', justifyContent: { xs: 'flex-start', sm: 'center' }, pl: { sm: 1 } }}>
              <Button 
                variant={isJoined ? "outlined" : "contained"} 
                color="primary" 
                onClick={handleJoinLeave}
                sx={{ 
                  height: 'fit-content',
                  minWidth: '80px',
                  px: 2,
                  py: 1
                }}
              >
                {isJoined ? 'Leave' : 'Join'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
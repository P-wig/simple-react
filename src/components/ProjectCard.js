import React, { useState } from 'react';
import { Card, CardContent, Typography, Button, Box, Grid } from '@mui/material';
import HardwareSet from './HardwareSet';

const ProjectCard = ({ project }) => {
  const [isJoined, setIsJoined] = useState(false);

  const handleJoinLeave = () => {
    setIsJoined(!isJoined);
  };

  return (
    <Card sx={{ width: '100%', p: 2 }}>
      <CardContent>
        <Grid container spacing={3} alignItems="flex-start">
          {/* Left side - Project info */}
          <Grid item xs={12} md={3}>
            <Typography variant="h6" component="h2" gutterBottom>
              {project.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Authorized Users:
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {project.users.join(', ')}
            </Typography>
          </Grid>

          {/* Middle - Hardware sets */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {project.hardwareSets.map(hwSet => (
                <HardwareSet 
                  key={hwSet.id} 
                  hardwareSet={hwSet}
                  isJoined={isJoined}
                />
              ))}
            </Box>
          </Grid>

          {/* Right side - Join button */}
          <Grid item xs={12} md={2}>
            <Button 
              variant={isJoined ? "outlined" : "contained"} 
              color="primary" 
              fullWidth
              onClick={handleJoinLeave}
              sx={{ height: 'fit-content' }}
            >
              {isJoined ? 'Leave' : 'Join'}
            </Button>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default ProjectCard;
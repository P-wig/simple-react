import React, { useState } from 'react';
import { Container, Typography, Stack } from '@mui/material';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const [projects] = useState([
    {
      id: 1,
      name: 'Project Name 1',
      users: ['user1', 'user2', 'user3'],
      hardwareSets: [
        { id: 1, name: 'HWSet1', available: 100, checkedOut: 0 },
        { id: 2, name: 'HWSet2', available: 100, checkedOut: 0 }
      ]
    },
    {
      id: 2,
      name: 'Project Name 2',
      users: ['user4', 'user5', 'user6'],
      hardwareSets: [
        { id: 1, name: 'HWSet1', available: 100, checkedOut: 0 },
        { id: 2, name: 'HWSet2', available: 100, checkedOut: 0 }
      ]
    },
    {
      id: 3,
      name: 'Project Name 3',
      users: ['user7', 'user8', 'user9'],
      hardwareSets: [
        { id: 1, name: 'HWSet1', available: 100, checkedOut: 0 },
        { id: 2, name: 'HWSet2', available: 100, checkedOut: 0 }
      ]
    }
  ]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Projects
      </Typography>
      <Stack spacing={3}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </Stack>
    </Container>
  );
};

export default Projects;
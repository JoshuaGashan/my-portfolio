import React from 'react';
import { AppBar, Toolbar, Typography, Container, Box, Button, CssBaseline, Grid, Paper, Card, CardContent, CardMedia, CardActions } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import LanguageIcon from '@mui/icons-material/Language';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#38bdf8' },
    background: { default: '#0f172a', paper: '#1e293b' },
  },
});

const skills = [
  { name: 'React.js', icon: <CodeIcon color="primary" /> },
  { name: 'JavaScript', icon: <LanguageIcon color="primary" /> },
  { name: 'Node.js', icon: <StorageIcon color="primary" /> },
  { name: 'HTML & CSS', icon: <CodeIcon color="primary" /> },
  { name: 'Visualization', icon: <StorageIcon color="primary" /> },
  { name: 'SQL', icon: <StorageIcon color="primary" /> },
];

// NEW: Your Projects List
const projects = [
  {
    title: "My Portfolio",
    description: "A professional portfolio built with React and Material UI.",
    tech: "React, MUI",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80"
  },
  {
    title: "Project Alpha",
    description: "A placeholder for your next big coding project.",
    tech: "JavaScript, HTML",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80"
  }
];

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', pb: 10 }}>
        
        <AppBar position="sticky" elevation={0} sx={{ bgcolor: '#0f172a', borderBottom: '1px solid #334155' }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>JOSHUA GASHAN</Typography>
            <Button color="inherit" href="#skills">Skills</Button>
            <Button color="inherit" href="#projects" sx={{ mx: 2 }}>Projects</Button>
            <Button variant="contained">Contact</Button>
          </Toolbar>
        </AppBar>

        {/* Hero Section */}
        <Container maxWidth="md" sx={{ pt: 15, pb: 10 }}>
          <Box textAlign="center">
            <Typography variant="h1" sx={{ fontWeight: 800, mb: 2, fontSize: { xs: '3rem', md: '5rem' } }}>
              Hi, I'm Joshua Gashan
            </Typography>
            <Typography variant="h4" color="textSecondary" sx={{ mb: 4 }}>
              BSc (Hons) in Data Science | Software Engineer | Full-Stack Developer
            </Typography>
          </Box>
        </Container>

        {/* Skills Section */}
        <Container id="skills" maxWidth="md" sx={{ mb: 10 }}>
          <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold', textAlign: 'center' }}>My Skills</Typography>
          <Grid container spacing={3}>
            {skills.map((skill, index) => (
              <Grid item xs={6} md={3} key={index}>
                <Paper sx={{ p: 3, textAlign: 'center', bgcolor: '#1e293b', border: '1px solid #334155' }}>
                  {skill.icon}
                  <Typography variant="h6" sx={{ mt: 1 }}>{skill.name}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* NEW: Projects Section */}
        <Container id="projects" maxWidth="md">
          <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold', textAlign: 'center' }}>Projects</Typography>
          <Grid container spacing={4}>
            {projects.map((project, index) => (
              <Grid item xs={12} sm={6} key={index}>
                <Card sx={{ bgcolor: '#1e293b', border: '1px solid #334155', height: '100%' }}>
                  <CardMedia component="img" height="140" image={project.image} alt={project.title} />
                  <CardContent>
                    <Typography variant="h5" gutterBottom>{project.title}</Typography>
                    <Typography variant="body2" color="textSecondary">{project.description}</Typography>
                    <Typography variant="caption" sx={{ color: '#38bdf8', mt: 2, display: 'block' }}>{project.tech}</Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary">View Code</Button>
                    <Button size="small" color="primary">Live Demo</Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

      </Box>
    </ThemeProvider>
  );
}

export default App;
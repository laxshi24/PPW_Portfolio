import React from 'react';
import { Box, Container, Typography, Grid, Paper, Chip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import EventNoteIcon from '@mui/icons-material/EventNote';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import PsychologyIcon from '@mui/icons-material/Psychology';

const projects = [
    {
        title: 'AI Workout Optimization System',
        description:
            'A Flutter mobile app powered by machine learning (Python) that personalizes fitness plans based on user goals, performance data, and health metrics. Uses ML algorithms to adapt workouts in real time.',
        tags: ['Mobile App', 'Machine Learning', 'Python', 'Flutter'],
        icon: <PsychologyIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
    {
        title: 'DocBooker Web App',
        description:
            'A full-stack medical appointment booking platform that enables patients to search for doctors, schedule appointments, and manage their healthcare records seamlessly.',
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
        icon: <EventNoteIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
    {
        title: 'Fit Club',
        description:
            'A responsive fitness web application showcasing workout programs, BMI calculator, and membership plans. Features smooth animations and a clean, modern UI built with React and Tailwind CSS.',
        tags: ['React', 'Tailwind CSS'],
        icon: <FitnessCenterIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
    {
        title: 'Online Logistic Management System',
        description:
            'A comprehensive logistics platform for managing shipments, tracking deliveries in real-time, and coordinating between suppliers, warehouses, and customers using the MERN stack.',
        tags: ['MongoDB', 'Express.js', 'React', 'Node.js'],
        icon: <LocalShippingIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
    {
        title: 'Online Grocery Ordering System',
        description:
            'A web-based grocery shopping platform allowing users to browse products, add to cart, and place orders. Built with Java for the backend and MySQL for data persistence.',
        tags: ['Java', 'MySQL'],
        icon: <ShoppingCartIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
    {
        title: 'Online Recipe Management System',
        description:
            'A dynamic recipe sharing and management platform where users can create, edit, search, and save their favourite recipes. Built with core web technologies and PHP for server-side processing.',
        tags: ['HTML', 'CSS', 'JavaScript', 'PHP'],
        icon: <MenuBookIcon sx={{ fontSize: 32, color: '#6B0000' }} />,
        accent: '#6B0000',
    },
];

const ProjectCard = ({ project, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        style={{ height: '100%' }}
    >
        <Paper
            elevation={0}
            sx={{
                height: '100%',
                border: '1px solid rgba(107,0,0,0.12)',
                borderRadius: 4,
                p: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                transition: 'all 0.28s ease',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'default',
                '&:hover': {
                    boxShadow: '0 16px 48px rgba(107,0,0,0.12)',
                    borderColor: 'rgba(107,0,0,0.3)',
                    transform: 'translateY(-6px)',
                },
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    bgcolor: '#6B0000',
                    opacity: 0,
                    transition: 'opacity 0.28s ease',
                },
                '&:hover::before': {
                    opacity: 1,
                },
            }}
        >
            {/* Icon */}
            <Box sx={{
                width: 56,
                height: 56,
                borderRadius: 3,
                bgcolor: 'rgba(107,0,0,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
            }}>
                {project.icon}
            </Box>

            {/* Title */}
            <Typography variant="h6" sx={{
                fontWeight: 800,
                lineHeight: 1.3,
                fontSize: { xs: '1rem', md: '1.05rem' },
            }}>
                {project.title}
            </Typography>

            {/* Description */}
            <Typography variant="body2" sx={{
                color: 'text.secondary',
                lineHeight: 1.8,
                flex: 1,
            }}>
                {project.description}
            </Typography>

            {/* Tags */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 'auto' }}>
                {project.tags.map((tag) => (
                    <Chip
                        key={tag}
                        label={tag}
                        size="small"
                        sx={{
                            bgcolor: 'rgba(107,0,0,0.07)',
                            color: '#6B0000',
                            fontWeight: 600,
                            fontSize: '0.7rem',
                            height: 24,
                        }}
                    />
                ))}
            </Box>
        </Paper>
    </motion.div>
);

const ProjectsSection = () => {
    return (
        <Box id="projects" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FDF8F8',
        }}>
            <Container maxWidth="lg">
                {/* Header */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    sx={{ mb: 6 }}
                >
                    <Typography variant="overline" sx={{
                        color: '#6B0000',
                        fontWeight: 700,
                        letterSpacing: 3,
                        mb: 1,
                        display: 'block',
                    }}>
                        Projects
                    </Typography>
                    <Typography variant="h3" sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.2rem' },
                    }}>
                        Things I've built
                    </Typography>
                </Box>

                <Grid container spacing={3}>
                    {projects.map((project, index) => (
                        <Grid item xs={12} sm={6} md={4} key={project.title} sx={{ display: 'flex' }}>
                            <ProjectCard project={project} index={index} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default ProjectsSection;

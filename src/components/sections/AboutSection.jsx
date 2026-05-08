import React from 'react';
import { Box, Typography, Container, Grid, Paper, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import DevicesIcon from '@mui/icons-material/Devices';

const stats = [
    { icon: <SchoolIcon sx={{ fontSize: 28, color: '#6B0000' }} />, value: '3+', label: 'Years at SLIIT' },
    { icon: <DevicesIcon sx={{ fontSize: 28, color: '#6B0000' }} />, value: '6+', label: 'Projects Built' },
    { icon: <WorkIcon sx={{ fontSize: 28, color: '#6B0000' }} />, value: '6mo', label: 'Internship' },
];

const AboutSection = () => {
    return (
        <Box id="about" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FFFFFF',
        }}>
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
                    {/* Avatar side */}
                    <Grid item xs={12} md={5}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            sx={{ display: 'flex', justifyContent: 'center' }}
                        >
                            <Box sx={{ position: 'relative', display: 'inline-flex' }}>
                                {/* Outer glow ring */}
                                <Box sx={{
                                    position: 'absolute',
                                    width: { xs: 252, md: 300 },
                                    height: { xs: 252, md: 300 },
                                    borderRadius: '50%',
                                    background: 'radial-gradient(circle, rgba(107,0,0,0.15) 0%, rgba(107,0,0,0.04) 60%, transparent 100%)',
                                    top: '50%',
                                    left: '50%',
                                    transform: 'translate(-50%, -50%)',
                                    zIndex: 0,
                                }} />
                                {/* Dashed border ring */}
                                <Box
                                    component={motion.div}
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                                    sx={{
                                        position: 'absolute',
                                        width: { xs: 236, md: 280 },
                                        height: { xs: 236, md: 280 },
                                        borderRadius: '50%',
                                        border: '2px dashed rgba(107,0,0,0.18)',
                                        top: '50%',
                                        left: '50%',
                                        transform: 'translate(-50%, -50%)',
                                        zIndex: 0,
                                    }}
                                />
                                <Avatar
                                    alt="Laxshika Sivalingam"
                                    sx={{
                                        width: { xs: 200, md: 245 },
                                        height: { xs: 200, md: 245 },
                                        bgcolor: '#6B0000',
                                        fontSize: { xs: '4rem', md: '5rem' },
                                        fontWeight: 800,
                                        color: 'white',
                                        border: '5px solid white',
                                        boxShadow: '0 20px 60px rgba(107,0,0,0.22)',
                                        position: 'relative',
                                        zIndex: 1,
                                        objectFit: 'cover',
                                    }}
                                >
                                    LS
                                </Avatar>
                                {/* Accent badge */}
                                <Box sx={{
                                    position: 'absolute',
                                    bottom: 12,
                                    right: -8,
                                    bgcolor: '#6B0000',
                                    color: 'white',
                                    borderRadius: 20,
                                    px: 1.5,
                                    py: 0.5,
                                    fontSize: '0.65rem',
                                    fontWeight: 800,
                                    letterSpacing: 0.5,
                                    boxShadow: '0 4px 12px rgba(107,0,0,0.4)',
                                    zIndex: 2,
                                    border: '2px solid white',
                                    whiteSpace: 'nowrap',
                                }}>
                                    IT Undergraduate
                                </Box>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Text side */}
                    <Grid item xs={12} md={7}>
                        <Box
                            component={motion.div}
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.15 }}
                        >
                            <Typography variant="overline" sx={{
                                color: '#6B0000',
                                fontWeight: 700,
                                letterSpacing: 3,
                                mb: 1,
                                display: 'block',
                            }}>
                                About Me
                            </Typography>

                            <Typography variant="h3" sx={{
                                fontWeight: 800,
                                mb: 2.5,
                                fontSize: { xs: '1.75rem', md: '2.2rem' },
                                lineHeight: 1.25,
                                color: 'text.primary',
                            }}>
                                Passionate about building{' '}
                                <Box component="span" sx={{ color: '#6B0000', fontStyle: 'italic', fontWeight: 300 }}>
                                    impactful
                                </Box>{' '}
                                software.
                            </Typography>

                            <Typography variant="body1" sx={{
                                color: 'text.secondary',
                                lineHeight: 1.9,
                                mb: 2,
                                fontSize: '1.05rem',
                            }}>
                                I am an enthusiastic IT undergraduate at Sri Lanka Institute of Information Technology
                                (SLIIT), pursuing a BSc in Information Technology (Special). I am passionate about
                                full-stack and mobile development, and I love creating applications that solve
                                real-world problems using modern technologies.
                            </Typography>

                            <Typography variant="body1" sx={{
                                color: 'text.secondary',
                                lineHeight: 1.9,
                                mb: 4,
                                fontSize: '1.05rem',
                            }}>
                                I completed a Software Engineer Intern role at{' '}
                                <Box component="span" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                    Gamage Recruiters (PVT) LTD
                                </Box>{' '}
                                from March 2025 to September 2025, where I gained hands-on experience building
                                real-world software products. I approach every project with curiosity, dedication,
                                and a commitment to writing clean, efficient code.
                            </Typography>

                            {/* Stats */}
                            <Grid container spacing={2}>
                                {stats.map((stat) => (
                                    <Grid item xs={4} key={stat.label}>
                                        <Paper elevation={0} sx={{
                                            p: 2,
                                            textAlign: 'center',
                                            border: '1px solid',
                                            borderColor: 'rgba(107,0,0,0.15)',
                                            borderRadius: 3,
                                            bgcolor: 'rgba(107,0,0,0.03)',
                                        }}>
                                            {stat.icon}
                                            <Typography variant="h5" sx={{
                                                fontWeight: 800,
                                                color: '#6B0000',
                                                mt: 0.5,
                                            }}>
                                                {stat.value}
                                            </Typography>
                                            <Typography variant="caption" sx={{
                                                color: 'text.secondary',
                                                fontWeight: 500,
                                                display: 'block',
                                                lineHeight: 1.3,
                                            }}>
                                                {stat.label}
                                            </Typography>
                                        </Paper>
                                    </Grid>
                                ))}
                            </Grid>
                        </Box>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
};

export default AboutSection;

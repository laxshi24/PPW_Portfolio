import React from 'react';
import { Box, Container, Typography, Paper, Chip, Grid } from '@mui/material';
import { motion } from 'framer-motion';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';

const responsibilities = [
    'Contributed to multiple software development projects, assisting in development, testing, and deployment of solutions',
    'Demonstrated excellent technical skills, adaptability, and a proactive approach to learning',
    'Collaborated seamlessly with cross-functional teams to meet project deadlines',
    'Actively participated in team meetings and assisted in understanding and implementing project requirements effectively',
    'Built and maintained features with a disciplined work ethic and commitment to excellence',
    'Earned commendation from supervisors and peers for strong collaboration and communication skills',
];

const ExperienceSection = () => {
    return (
        <Box id="experience" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FFFFFF',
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
                        Experience
                    </Typography>
                    <Typography variant="h3" sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.2rem' },
                    }}>
                        Professional Journey
                    </Typography>
                </Box>

                {/* Experience card */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Paper elevation={0} sx={{
                        border: '1px solid rgba(107,0,0,0.15)',
                        borderRadius: 4,
                        overflow: 'hidden',
                        position: 'relative',
                    }}>
                        {/* Top maroon bar */}
                        <Box sx={{ height: 5, bgcolor: '#6B0000' }} />

                        <Box sx={{ p: { xs: 3, md: 4 } }}>
                            <Grid container spacing={3} alignItems="flex-start">
                                {/* Icon */}
                                <Grid item xs={12} sm="auto">
                                    <Box sx={{
                                        width: 64,
                                        height: 64,
                                        borderRadius: 3,
                                        bgcolor: 'rgba(107,0,0,0.08)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}>
                                        <WorkOutlineIcon sx={{ fontSize: 30, color: '#6B0000' }} />
                                    </Box>
                                </Grid>

                                {/* Details */}
                                <Grid item xs>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center', mb: 0.5 }}>
                                        <Chip
                                            label="Internship"
                                            size="small"
                                            sx={{
                                                bgcolor: 'rgba(107,0,0,0.09)',
                                                color: '#6B0000',
                                                fontWeight: 700,
                                                fontSize: '0.72rem',
                                            }}
                                        />
                                        <Chip
                                            label="Full-time"
                                            size="small"
                                            variant="outlined"
                                            sx={{ color: 'text.secondary', fontSize: '0.72rem' }}
                                        />
                                    </Box>

                                    <Typography variant="h5" sx={{ fontWeight: 800, mb: 0.5, fontSize: { xs: '1.15rem', md: '1.35rem' } }}>
                                        Software Engineer Intern
                                    </Typography>

                                    <Typography variant="h6" sx={{
                                        color: '#6B0000',
                                        fontWeight: 700,
                                        fontSize: { xs: '1rem', md: '1.1rem' },
                                        mb: 0.5,
                                    }}>
                                        Gamage Recruiters (PVT) LTD
                                    </Typography>
                                    <Typography variant="caption" sx={{
                                        color: 'text.secondary', fontStyle: 'italic', mb: 1.5, display: 'block',
                                    }}>
                                        Signed by Harshana Gamage — Chairman &amp; Director
                                    </Typography>

                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 3 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
                                            <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                27 March 2025 – 28 September 2025 (6 months)
                                            </Typography>
                                        </Box>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: 'text.secondary' }}>
                                            <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                676/1 Galle Road, Nalluruwa, Panadura, Sri Lanka
                                            </Typography>
                                        </Box>
                                    </Box>

                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                                        Key Responsibilities
                                    </Typography>

                                    <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'flex', flexDirection: 'column', gap: 1 }}>
                                        {responsibilities.map((item) => (
                                            <Box component="li" key={item} sx={{ color: 'text.secondary', lineHeight: 1.7 }}>
                                                <Typography variant="body2" component="span">{item}</Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </Grid>
                            </Grid>
                        </Box>
                    </Paper>
                </Box>
            </Container>
        </Box>
    );
};

export default ExperienceSection;

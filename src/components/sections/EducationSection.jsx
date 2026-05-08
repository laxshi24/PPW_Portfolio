import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import { motion } from 'framer-motion';
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const educationItems = [
    {
        period: '2022 – Present',
        degree: 'BSc in Information Technology (Special)',
        institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
        detail: 'Undergraduate program with a focus on software engineering, full-stack development, and mobile applications.',
        icon: <SchoolIcon />,
        active: true,
    },
    {
        period: '2022 – 2024',
        degree: 'Diploma in Information Technology (DiTec)',
        institution: 'SLIIT',
        detail: 'Foundation-level certification covering core computing, networking, and programming fundamentals.',
        icon: <MenuBookIcon />,
        active: false,
    },
    {
        period: '2019',
        degree: 'G.C.E. Advanced Level (A/L)',
        institution: "Udupiddy Girls' College",
        detail: 'Completed Advanced Level examinations in the technology stream.',
        icon: <SchoolIcon />,
        active: false,
    },
    {
        period: '2016',
        degree: "G.C.E. Ordinary Level (O/L)",
        institution: "Udupiddy Girls' College",
        detail: 'Completed Ordinary Level examinations with strong results across all subjects.',
        icon: <SchoolIcon />,
        active: false,
    },
];

const EducationSection = () => {
    return (
        <Box id="education" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FDF8F8',
        }}>
            <Container maxWidth="md">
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
                        Education
                    </Typography>
                    <Typography variant="h3" sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.2rem' },
                    }}>
                        Academic Background
                    </Typography>
                </Box>

                {/* Timeline */}
                <Box sx={{ position: 'relative' }}>
                    {/* Vertical line */}
                    <Box sx={{
                        position: 'absolute',
                        left: { xs: 20, md: 28 },
                        top: 0,
                        bottom: 0,
                        width: 2,
                        bgcolor: 'rgba(107,0,0,0.15)',
                        zIndex: 0,
                    }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        {educationItems.map((item, index) => (
                            <motion.div
                                key={item.degree}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Box sx={{ display: 'flex', gap: { xs: 3, md: 4 }, position: 'relative' }}>
                                    {/* Timeline dot */}
                                    <Box sx={{
                                        flexShrink: 0,
                                        width: { xs: 40, md: 56 },
                                        height: { xs: 40, md: 56 },
                                        borderRadius: '50%',
                                        bgcolor: item.active ? '#6B0000' : 'rgba(107,0,0,0.1)',
                                        border: '3px solid',
                                        borderColor: item.active ? '#6B0000' : 'rgba(107,0,0,0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: item.active ? 'white' : '#6B0000',
                                        position: 'relative',
                                        zIndex: 1,
                                        boxShadow: item.active ? '0 0 0 6px rgba(107,0,0,0.1)' : 'none',
                                    }}>
                                        {item.icon}
                                    </Box>

                                    {/* Card */}
                                    <Paper elevation={0} sx={{
                                        flex: 1,
                                        p: { xs: 2.5, md: 3 },
                                        border: '1px solid',
                                        borderColor: item.active ? 'rgba(107,0,0,0.25)' : 'rgba(107,0,0,0.1)',
                                        borderRadius: 3,
                                        bgcolor: item.active ? 'rgba(107,0,0,0.02)' : 'white',
                                        mb: 0.5,
                                    }}>
                                        <Typography variant="caption" sx={{
                                            color: '#6B0000',
                                            fontWeight: 700,
                                            letterSpacing: 1,
                                            display: 'block',
                                            mb: 0.5,
                                        }}>
                                            {item.period}
                                            {item.active && (
                                                <Box component="span" sx={{
                                                    ml: 1.5,
                                                    px: 1,
                                                    py: 0.2,
                                                    borderRadius: 1,
                                                    bgcolor: '#6B0000',
                                                    color: 'white',
                                                    fontSize: '0.65rem',
                                                    fontWeight: 700,
                                                    letterSpacing: 0.5,
                                                }}>
                                                    CURRENT
                                                </Box>
                                            )}
                                        </Typography>

                                        <Typography variant="subtitle1" sx={{
                                            fontWeight: 800,
                                            mb: 0.25,
                                            lineHeight: 1.3,
                                        }}>
                                            {item.degree}
                                        </Typography>

                                        <Typography variant="body2" sx={{
                                            color: '#6B0000',
                                            fontWeight: 600,
                                            mb: 1,
                                        }}>
                                            {item.institution}
                                        </Typography>

                                        <Typography variant="body2" sx={{
                                            color: 'text.secondary',
                                            lineHeight: 1.7,
                                        }}>
                                            {item.detail}
                                        </Typography>
                                    </Paper>
                                </Box>
                            </motion.div>
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default EducationSection;

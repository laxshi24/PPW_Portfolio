import React from 'react';
import { Box, Container, Typography, Button, Avatar, Chip, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import CodeIcon from '@mui/icons-material/Code';
import EmailIcon from '@mui/icons-material/Email';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const HeroSection = () => {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <Box
            id="home"
            sx={{
                scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
                minHeight: '100vh',
                bgcolor: '#6B0000',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                pt: { xs: 10, md: 0 },
                pb: { xs: 8, md: 0 },
            }}
        >
            {/* Decorative background circles */}
            <Box sx={{
                position: 'absolute', top: -180, right: -180,
                width: 550, height: 550, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.07)', zIndex: 0,
            }} />
            <Box sx={{
                position: 'absolute', bottom: -120, left: -120,
                width: 420, height: 420, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.05)', zIndex: 0,
            }} />
            <Box sx={{
                position: 'absolute', top: '15%', right: '8%',
                width: 220, height: 220, borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.04)', zIndex: 0,
            }} />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                <Box sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'center',
                    gap: { xs: 6, md: 8 },
                }}>
                    {/* Text Content */}
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        sx={{ flex: 1 }}
                    >
                        <Chip
                            label="Undergraduate Software Engineer"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.13)',
                                color: 'white',
                                fontWeight: 600,
                                letterSpacing: 0.4,
                                mb: 3,
                                fontSize: '0.78rem',
                                border: '1px solid rgba(255,255,255,0.2)',
                                height: 32,
                            }}
                        />

                        <Typography sx={{
                            color: 'rgba(255,255,255,0.7)',
                            fontWeight: 500,
                            fontSize: { xs: '1.1rem', md: '1.25rem' },
                            mb: 0.5,
                        }}>
                            Hi, I'm
                        </Typography>

                        <Typography variant="h1" sx={{
                            color: 'white',
                            fontWeight: 800,
                            mb: 2.5,
                            fontSize: { xs: '2.6rem', md: '4rem' },
                            lineHeight: 1.1,
                        }}>
                            Laxshika{' '}
                            <Box component="span" sx={{ color: 'rgba(255,255,255,0.75)', fontStyle: 'italic', fontWeight: 300 }}>
                                Sivalingam
                            </Box>
                        </Typography>

                        <Typography sx={{
                            color: 'rgba(255,255,255,0.78)',
                            fontSize: { xs: '1rem', md: '1.1rem' },
                            lineHeight: 1.9,
                            mb: 4,
                            maxWidth: 520,
                        }}>
                            An enthusiastic IT undergraduate at SLIIT, passionate about building
                            full-stack and mobile applications that solve real-world problems.
                        </Typography>

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Button
                                variant="contained"
                                size="large"
                                startIcon={<CodeIcon />}
                                onClick={() => scrollTo('projects')}
                                sx={{
                                    bgcolor: 'white',
                                    color: '#6B0000',
                                    fontWeight: 700,
                                    '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' },
                                }}
                            >
                                View Projects
                            </Button>
                            <Button
                                variant="outlined"
                                size="large"
                                startIcon={<EmailIcon />}
                                onClick={() => scrollTo('contact')}
                                sx={{
                                    borderColor: 'rgba(255,255,255,0.45)',
                                    color: 'white',
                                    fontWeight: 600,
                                    borderWidth: 2,
                                    '&:hover': {
                                        borderColor: 'white',
                                        borderWidth: 2,
                                        bgcolor: 'rgba(255,255,255,0.08)',
                                    },
                                }}
                            >
                                Contact Me
                            </Button>
                        </Stack>
                    </Box>

                    {/* Avatar */}
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, scale: 0.75 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}
                        sx={{
                            flexShrink: 0,
                            position: 'relative',
                            width: { xs: 240, md: 320 },
                            height: { xs: 240, md: 320 },
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        {/* Rotating dashed ring */}
                        <Box
                            component={motion.div}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: '50%',
                                border: '2px dashed rgba(255,255,255,0.22)',
                            }}
                        />
                        {/* Static outer ring */}
                        <Box sx={{
                            position: 'absolute',
                            inset: 18,
                            borderRadius: '50%',
                            border: '1px solid rgba(255,255,255,0.1)',
                        }} />
                        {/* Avatar */}
                        <Avatar
                            alt="Laxshika Sivalingam"
                            sx={{
                                width: { xs: 175, md: 240 },
                                height: { xs: 175, md: 240 },
                                bgcolor: 'rgba(255,255,255,0.13)',
                                border: '4px solid rgba(255,255,255,0.35)',
                                fontSize: { xs: '3.5rem', md: '5rem' },
                                fontWeight: 800,
                                color: 'white',
                                letterSpacing: '-0.02em',
                                backdropFilter: 'blur(8px)',
                                objectFit: 'cover',
                            }}
                        >
                            LS
                        </Avatar>
                    </Box>
                </Box>
            </Container>

            {/* Scroll indicator */}
            <Box
                component={motion.div}
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                sx={{
                    position: 'absolute',
                    bottom: 32,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    color: 'rgba(255,255,255,0.45)',
                }}
            >
                <Typography variant="caption" sx={{ mb: 0.5 }}>Scroll down</Typography>
                <KeyboardArrowDownIcon fontSize="small" />
            </Box>
        </Box>
    );
};

export default HeroSection;

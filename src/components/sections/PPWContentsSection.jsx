import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadIcon from '@mui/icons-material/Download';
import PersonIcon from '@mui/icons-material/Person';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import DescriptionIcon from '@mui/icons-material/Description';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import resumePdf from '../../assets/Laxshika Sivalingam Resume .pdf';

const contents = [
    {
        num: '01',
        title: 'Introduction to Yourself',
        desc: 'Personal overview, background, and who I am as a student and future professional.',
        section: 'about',
        Icon: PersonIcon,
    },
    {
        num: '02',
        title: 'Reflective Journal',
        desc: 'My reflections on all 13 topics covered in Preparing for the Professional World.',
        section: 'journal',
        Icon: AutoStoriesIcon,
    },
    {
        num: '03',
        title: 'Career Development Plan',
        desc: 'Short, medium, and long-term career goals to succeed in the IT industry.',
        section: 'career',
        Icon: TrendingUpIcon,
    },
    {
        num: '04',
        title: 'Curriculum Vitae',
        desc: 'Education background, internship experience, technical skills, and downloadable CV.',
        section: 'education',
        Icon: DescriptionIcon,
        download: resumePdf,
    },
    {
        num: '05',
        title: 'Certifications',
        desc: 'Technical and soft skill certificates obtained through online and physical courses within the last year.',
        section: 'certifications',
        Icon: WorkspacePremiumIcon,
    },
];

const PPWContentsSection = () => {
    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
        <Box
            id="contents"
            sx={{
                scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
                py: { xs: 8, md: 11 },
                background: 'linear-gradient(135deg, #3D0000 0%, #6B0000 55%, #5A0000 100%)',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Decorative background rings */}
            <Box sx={{ position: 'absolute', top: -120, right: -120, width: 450, height: 450, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.06)', zIndex: 0, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', bottom: -100, left: -100, width: 360, height: 360, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)', zIndex: 0, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', top: '35%', right: '5%', width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.03)', zIndex: 0, pointerEvents: 'none' }} />
            <Box sx={{ position: 'absolute', top: '10%', left: '12%', width: 130, height: 130, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.04)', zIndex: 0, pointerEvents: 'none' }} />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                {/* Section header */}
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    sx={{ mb: { xs: 5, md: 7 }, textAlign: 'center' }}
                >
                    <Box sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        bgcolor: 'rgba(255,255,255,0.1)',
                        border: '1px solid rgba(255,255,255,0.22)',
                        borderRadius: 20,
                        px: 2.5,
                        py: 0.8,
                        mb: 3,
                        backdropFilter: 'blur(4px)',
                    }}>
                        <Typography sx={{
                            color: 'rgba(255,255,255,0.92)',
                            fontWeight: 700,
                            fontSize: '0.72rem',
                            letterSpacing: 2.5,
                            textTransform: 'uppercase',
                        }}>
                            PPW Portfolio Requirements
                        </Typography>
                    </Box>

                    <Typography variant="h2" sx={{
                        color: 'white',
                        fontWeight: 800,
                        fontSize: { xs: '2rem', sm: '2.4rem', md: '3rem' },
                        mb: 2,
                        lineHeight: 1.15,
                        letterSpacing: '-0.02em',
                    }}>
                        5 Main Content Areas
                    </Typography>

                    <Typography sx={{
                        color: 'rgba(255,255,255,0.68)',
                        fontSize: { xs: '1rem', md: '1.08rem' },
                        maxWidth: 520,
                        mx: 'auto',
                        lineHeight: 1.8,
                    }}>
                        This portfolio covers all five required content areas for Preparing for the Professional World.
                    </Typography>
                </Box>

                {/* Content cards */}
                <Grid container spacing={2.5} justifyContent="center">
                    {contents.map(({ num, title, desc, section, Icon, download }, idx) => (
                        <Grid item xs={12} sm={6} md={4} key={num}>
                            <Box
                                component={motion.div}
                                initial={{ opacity: 0, y: 32 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: idx * 0.09 }}
                                sx={{ height: '100%' }}
                            >
                                <Paper
                                    elevation={0}
                                    sx={{
                                        height: '100%',
                                        p: { xs: 2.5, md: 3 },
                                        borderRadius: '20px',
                                        bgcolor: 'rgba(255,255,255,0.97)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: 2,
                                        cursor: 'pointer',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                                        '&:hover': {
                                            transform: 'translateY(-6px)',
                                            boxShadow: '0 24px 64px rgba(0,0,0,0.32)',
                                        },
                                        '&:hover .ghost-num': {
                                            opacity: 0.09,
                                        },
                                    }}
                                    onClick={() => scrollTo(section)}
                                >
                                    {/* Ghost number watermark */}
                                    <Typography className="ghost-num" sx={{
                                        position: 'absolute',
                                        top: -6,
                                        right: 8,
                                        fontSize: '7.5rem',
                                        fontWeight: 900,
                                        color: '#6B0000',
                                        opacity: 0.04,
                                        lineHeight: 1,
                                        userSelect: 'none',
                                        pointerEvents: 'none',
                                        transition: 'opacity 0.25s ease',
                                        letterSpacing: '-0.04em',
                                    }}>
                                        {num}
                                    </Typography>

                                    {/* Number pill + icon row */}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                        <Box sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: '50%',
                                            background: 'linear-gradient(135deg, #6B0000 0%, #9B1A1A 100%)',
                                            color: 'white',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            fontWeight: 900,
                                            fontSize: '0.85rem',
                                            flexShrink: 0,
                                            boxShadow: '0 4px 12px rgba(107,0,0,0.35)',
                                        }}>
                                            {num}
                                        </Box>
                                        <Box sx={{
                                            width: 40,
                                            height: 40,
                                            borderRadius: '10px',
                                            bgcolor: 'rgba(107,0,0,0.08)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            flexShrink: 0,
                                        }}>
                                            <Icon sx={{ color: '#6B0000', fontSize: 20 }} />
                                        </Box>
                                    </Box>

                                    {/* Title */}
                                    <Typography sx={{
                                        fontWeight: 800,
                                        lineHeight: 1.3,
                                        fontSize: { xs: '1rem', md: '1.08rem' },
                                        color: '#1A1A1A',
                                        letterSpacing: '-0.01em',
                                    }}>
                                        {title}
                                    </Typography>

                                    {/* Description */}
                                    <Typography variant="body2" sx={{
                                        color: '#666',
                                        lineHeight: 1.78,
                                        flex: 1,
                                        fontSize: '0.875rem',
                                    }}>
                                        {desc}
                                    </Typography>

                                    {/* CTA row */}
                                    <Box sx={{
                                        display: 'flex',
                                        gap: 1.5,
                                        mt: 'auto',
                                        alignItems: 'center',
                                        pt: 1,
                                        borderTop: '1px solid rgba(0,0,0,0.06)',
                                        flexWrap: 'wrap',
                                    }}>
                                        <Button
                                            size="small"
                                            endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                                            onClick={(e) => { e.stopPropagation(); scrollTo(section); }}
                                            sx={{
                                                color: '#6B0000',
                                                fontWeight: 700,
                                                fontSize: '0.8rem',
                                                p: 0,
                                                minWidth: 0,
                                                letterSpacing: 0.2,
                                                '&:hover': { bgcolor: 'transparent', opacity: 0.7 },
                                            }}
                                        >
                                            View Section
                                        </Button>
                                        {download && (
                                            <>
                                                <Box sx={{ width: 1, height: 14, bgcolor: 'rgba(0,0,0,0.12)' }} />
                                                <Button
                                                    size="small"
                                                    component="a"
                                                    href={download}
                                                    download="Laxshika Sivalingam CV.pdf"
                                                    startIcon={<DownloadIcon sx={{ fontSize: 14 }} />}
                                                    onClick={(e) => e.stopPropagation()}
                                                    sx={{
                                                        color: '#888',
                                                        fontWeight: 600,
                                                        fontSize: '0.8rem',
                                                        p: 0,
                                                        minWidth: 0,
                                                        '&:hover': { bgcolor: 'transparent', color: '#6B0000' },
                                                    }}
                                                >
                                                    Download CV
                                                </Button>
                                            </>
                                        )}
                                    </Box>
                                </Paper>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default PPWContentsSection;

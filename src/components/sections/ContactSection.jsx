import React from 'react';
import { Box, Container, Typography, Grid, Paper, Button, Stack } from '@mui/material';
import { motion } from 'framer-motion';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const contacts = [
    {
        icon: <EmailOutlinedIcon sx={{ fontSize: 28, color: '#6B0000' }} />,
        label: 'Email',
        value: 'laxshisiva@gmail.com',
        href: 'mailto:laxshisiva@gmail.com',
        cta: 'Send Email',
    },
    {
        icon: <PhoneOutlinedIcon sx={{ fontSize: 28, color: '#6B0000' }} />,
        label: 'Phone',
        value: '+94 76 289 5836',
        href: 'tel:+94762895836',
        cta: 'Call',
    },
    {
        icon: <LinkedInIcon sx={{ fontSize: 28, color: '#0A66C2' }} />,
        label: 'LinkedIn',
        value: 'linkedin.com/in/laxshika',
        href: 'https://www.linkedin.com/in/laxshika',
        cta: 'Connect',
    },
    {
        icon: <GitHubIcon sx={{ fontSize: 28, color: '#181717' }} />,
        label: 'GitHub',
        value: 'github.com/laxshi24',
        href: 'https://github.com/laxshi24',
        cta: 'View Code',
    },
];

const ContactSection = () => {
    return (
        <Box id="contact" sx={{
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
                    sx={{ textAlign: 'center', mb: 7 }}
                >
                    <Typography variant="overline" sx={{
                        color: '#6B0000',
                        fontWeight: 700,
                        letterSpacing: 3,
                        mb: 1,
                        display: 'block',
                    }}>
                        Contact
                    </Typography>
                    <Typography variant="h3" sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.2rem' },
                        mb: 1.5,
                    }}>
                        Let's work together
                    </Typography>
                    <Typography variant="body1" sx={{
                        color: 'text.secondary',
                        maxWidth: 500,
                        mx: 'auto',
                        lineHeight: 1.8,
                    }}>
                        I'm open to internships, collaborations, and exciting projects.
                        Feel free to reach out through any of the channels below.
                    </Typography>
                </Box>

                <Grid container spacing={3} justifyContent="center">
                    {contacts.map((item, index) => (
                        <Grid item xs={12} sm={6} md={3} key={item.label}>
                            <motion.div
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: index * 0.1 }}
                                style={{ height: '100%' }}
                            >
                                <Paper elevation={0} sx={{
                                    height: '100%',
                                    p: 3,
                                    textAlign: 'center',
                                    border: '1px solid rgba(107,0,0,0.12)',
                                    borderRadius: 4,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 1.5,
                                    transition: 'all 0.25s ease',
                                    '&:hover': {
                                        boxShadow: '0 12px 40px rgba(107,0,0,0.10)',
                                        borderColor: 'rgba(107,0,0,0.28)',
                                        transform: 'translateY(-4px)',
                                    },
                                }}>
                                    <Box sx={{
                                        width: 56,
                                        height: 56,
                                        borderRadius: 3,
                                        bgcolor: 'rgba(107,0,0,0.07)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                    }}>
                                        {item.icon}
                                    </Box>

                                    <Typography variant="caption" sx={{
                                        fontWeight: 700,
                                        letterSpacing: 1.5,
                                        color: 'text.secondary',
                                        textTransform: 'uppercase',
                                    }}>
                                        {item.label}
                                    </Typography>

                                    <Typography variant="body2" sx={{
                                        fontWeight: 600,
                                        color: 'text.primary',
                                        wordBreak: 'break-all',
                                        lineHeight: 1.4,
                                    }}>
                                        {item.value}
                                    </Typography>

                                    <Button
                                        component="a"
                                        href={item.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        variant="outlined"
                                        color="primary"
                                        size="small"
                                        endIcon={<OpenInNewIcon sx={{ fontSize: 14 }} />}
                                        sx={{
                                            mt: 'auto',
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            borderWidth: 1.5,
                                            px: 2,
                                            '&:hover': { borderWidth: 1.5 },
                                        }}
                                    >
                                        {item.cta}
                                    </Button>
                                </Paper>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default ContactSection;

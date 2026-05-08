import React from 'react';
import {
    Box,
    Container,
    Typography,
    IconButton,
    Stack,
    Divider,
    Link as MuiLink,
    Avatar,
} from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';

const MAROON = '#6B0000';

const Footer = () => {
    const socials = [
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/laxshika',
            icon: <LinkedInIcon fontSize="small" />,
        },
        {
            label: 'GitHub',
            href: 'https://github.com/laxshi24',
            icon: <GitHubIcon fontSize="small" />,
        },
        {
            label: 'Email',
            href: 'mailto:laxshisiva@gmail.com',
            icon: <EmailOutlinedIcon fontSize="small" />,
        },
    ];

    return (
        <Box component="footer" sx={{ mt: 'auto' }}>
            <Box sx={{
                bgcolor: MAROON,
                color: 'white',
                borderTopLeftRadius: { xs: 20, md: 32 },
                borderTopRightRadius: { xs: 20, md: 32 },
                overflow: 'hidden',
            }}>
                <Container maxWidth="lg" sx={{ py: { xs: 5, md: 6 } }}>
                    <Box sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', md: 'row' },
                        alignItems: { xs: 'flex-start', md: 'center' },
                        justifyContent: 'space-between',
                        gap: 3,
                        mb: 4,
                    }}>
                        {/* Brand */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{
                                width: 44,
                                height: 44,
                                bgcolor: 'rgba(255,255,255,0.15)',
                                border: '1.5px solid rgba(255,255,255,0.25)',
                                fontSize: '0.9rem',
                                fontWeight: 800,
                                color: 'white',
                            }}>
                                LS
                            </Avatar>
                            <Box>
                                <Typography sx={{ fontWeight: 800, color: 'white', lineHeight: 1.2 }}>
                                    Laxshika Sivalingam
                                </Typography>
                                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)' }}>
                                    Undergraduate Software Engineer
                                </Typography>
                            </Box>
                        </Box>

                        {/* Social icons */}
                        <Stack direction="row" spacing={1}>
                            {socials.map((item) => (
                                <IconButton
                                    key={item.label}
                                    aria-label={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noreferrer"
                                    size="small"
                                    sx={{
                                        color: 'white',
                                        border: '1px solid rgba(255,255,255,0.2)',
                                        bgcolor: 'rgba(255,255,255,0.08)',
                                        '&:hover': {
                                            bgcolor: 'rgba(255,255,255,0.18)',
                                            borderColor: 'rgba(255,255,255,0.4)',
                                        },
                                    }}
                                >
                                    {item.icon}
                                </IconButton>
                            ))}
                        </Stack>
                    </Box>

                    {/* Contact info row */}
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(255,255,255,0.75)' }}>
                            <EmailOutlinedIcon sx={{ fontSize: 16 }} />
                            <MuiLink
                                href="mailto:laxshisiva@gmail.com"
                                underline="hover"
                                sx={{ color: 'rgba(255,255,255,0.75)', '&:hover': { color: 'white' }, fontSize: 14 }}
                            >
                                laxshisiva@gmail.com
                            </MuiLink>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'rgba(255,255,255,0.75)' }}>
                            <PhoneOutlinedIcon sx={{ fontSize: 16 }} />
                            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                                +94 76 289 5836
                            </Typography>
                        </Box>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mb: 3 }} />

                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexDirection: { xs: 'column', md: 'row' },
                        gap: 1.5,
                    }}>
                        <Typography variant="body2" sx={{ opacity: 0.65 }}>
                            © {new Date().getFullYear()} Laxshika Sivalingam. All rights reserved.
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.5, fontSize: '0.78rem' }}>
                            BSc IT (Special) · SLIIT · Sri Lanka
                        </Typography>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
};

export default Footer;

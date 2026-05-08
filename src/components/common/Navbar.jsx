import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Container,
    Box,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    ListItemButton,
    useTheme,
    useMediaQuery,
    Divider,
    Avatar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import { alpha } from '@mui/material/styles';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

const MAROON = '#6B0000';

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [scrolled, setScrolled] = useState(false);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const location = useLocation();
    const navigate = useNavigate();
    const appBarRef = useRef(null);

    const navItems = useMemo(
        () => [
            { name: 'Home', section: 'home' },
            { name: 'About', section: 'about' },
            { name: 'Journal', section: 'journal' },
            { name: 'Career Plan', section: 'career' },
            { name: 'Skills', section: 'skills' },
            { name: 'Experience', section: 'experience' },
            { name: 'Projects', section: 'projects' },
            { name: 'Certifications', section: 'certifications' },
            { name: 'Education', section: 'education' },
            { name: 'Contact', section: 'contact' },
        ],
        [],
    );

    const handleDrawerToggle = () => setMobileOpen((prev) => !prev);
    const isActive = (item) => activeSection === item.section;

    useEffect(() => {
        if (location.hash) {
            const hashId = location.hash.replace('#', '');
            if (hashId) setActiveSection(hashId);
        } else if (location.pathname === '/') {
            setActiveSection('home');
        }
    }, [location.hash, location.pathname]);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useLayoutEffect(() => {
        const root = document.documentElement;
        const apply = () => {
            const height = appBarRef.current?.offsetHeight || (isMobile ? 64 : 72);
            root.style.setProperty('--navbar-height', `${height}px`);
        };
        apply();
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(apply) : null;
        if (ro && appBarRef.current) ro.observe(appBarRef.current);
        window.addEventListener('resize', apply);
        return () => {
            window.removeEventListener('resize', apply);
            if (ro) ro.disconnect();
        };
    }, [isMobile]);

    const getScrollOffset = () => {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--navbar-height');
        return (Number.parseFloat(raw) || (isMobile ? 64 : 72)) + 16;
    };

    const scrollToSection = (section) => {
        const el = document.getElementById(section);
        if (!el) return;
        const offset = getScrollOffset();
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    };

    useEffect(() => {
        const ids = navItems.map((x) => x.section);
        let rafId = 0;

        const computeActive = () => {
            const offset = getScrollOffset() + 8;
            const y = window.scrollY + offset;
            let current = 'home';
            let currentTop = -Infinity;
            for (const id of ids) {
                const el = document.getElementById(id);
                if (!el) continue;
                const top = el.getBoundingClientRect().top + window.scrollY;
                if (top <= y && top > currentTop) {
                    currentTop = top;
                    current = id;
                }
            }
            setActiveSection(current);
        };

        const onScrollOrResize = () => {
            if (rafId) return;
            rafId = window.requestAnimationFrame(() => { rafId = 0; computeActive(); });
        };

        computeActive();
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize);
        return () => {
            if (rafId) window.cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [navItems, isMobile]);

    const handleNavClick = (section) => (e) => {
        e.preventDefault();
        setMobileOpen(false);
        setActiveSection(section);
        const targetHash = `#${section}`;
        const isSameTarget = location.pathname === '/' && location.hash === targetHash;
        if (isSameTarget) {
            requestAnimationFrame(() => scrollToSection(section));
            return;
        }
        navigate({ pathname: '/', hash: targetHash });
    };

    const drawer = (
        <Box sx={{ width: 260, height: '100%', bgcolor: '#6B0000' }}>
            <Box sx={{ px: 3, pt: 3, pb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{
                            width: 36, height: 36, bgcolor: 'rgba(255,255,255,0.15)',
                            fontSize: '0.85rem', fontWeight: 800, color: 'white',
                            border: '1.5px solid rgba(255,255,255,0.25)',
                        }}>LS</Avatar>
                        <Typography sx={{ fontWeight: 800, color: 'white', fontSize: '1rem' }}>
                            Laxshika S.
                        </Typography>
                    </Box>
                    <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
                        <CloseIcon />
                    </IconButton>
                </Box>
                <Divider sx={{ borderColor: 'rgba(255,255,255,0.15)', mb: 1.5 }} />
                <List sx={{ py: 0 }}>
                    {navItems.map((item) => (
                        <ListItem key={item.name} disablePadding>
                            <ListItemButton
                                component="a"
                                href={`/#${item.section}`}
                                onClick={handleNavClick(item.section)}
                                sx={{
                                    my: 0.25,
                                    borderRadius: 2,
                                    backgroundColor: isActive(item)
                                        ? 'rgba(255,255,255,0.15)'
                                        : 'transparent',
                                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.10)' },
                                }}
                            >
                                <ListItemText
                                    primary={item.name}
                                    primaryTypographyProps={{
                                        fontWeight: isActive(item) ? 800 : 500,
                                        color: 'white',
                                        fontSize: '0.95rem',
                                    }}
                                />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
                <Box sx={{ px: 1, pt: 2 }}>
                    <Button
                        fullWidth
                        variant="contained"
                        startIcon={<DownloadIcon />}
                        onClick={() => { setMobileOpen(false); navigate('/print'); }}
                        sx={{
                            bgcolor: 'white',
                            color: MAROON,
                            fontWeight: 800,
                            textTransform: 'none',
                            borderRadius: 2,
                            boxShadow: 'none',
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.88)', boxShadow: 'none' },
                        }}
                    >
                        Download PDF
                    </Button>
                </Box>
            </Box>
        </Box>
    );

    return (
        <AppBar
            ref={appBarRef}
            component={motion.header}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            position="sticky"
            elevation={0}
            sx={{
                backdropFilter: 'blur(20px)',
                backgroundColor: scrolled ? alpha('#FFFFFF', 0.96) : alpha('#FFFFFF', 0.92),
                borderBottom: '1px solid rgba(107,0,0,0.1)',
                boxShadow: scrolled ? '0 4px 24px rgba(107,0,0,0.08)' : 'none',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar
                    disableGutters
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        minHeight: { xs: 64, md: 72 },
                    }}
                >
                    {/* Logo */}
                    <Box
                        component="button"
                        type="button"
                        onClick={(e) => handleNavClick('home')(e)}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.25,
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                            cursor: 'pointer',
                        }}
                    >
                        <Avatar sx={{
                            width: 36,
                            height: 36,
                            bgcolor: MAROON,
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            color: 'white',
                        }}>
                            LS
                        </Avatar>
                        <Typography sx={{
                            fontWeight: 800,
                            color: MAROON,
                            fontSize: '1.05rem',
                            letterSpacing: '-0.01em',
                        }}>
                            Laxshika S.
                        </Typography>
                    </Box>

                    {isMobile ? (
                        <>
                            <IconButton
                                onClick={handleDrawerToggle}
                                sx={{ color: MAROON }}
                                aria-label="open menu"
                            >
                                <MenuIcon />
                            </IconButton>
                            <Drawer
                                anchor="right"
                                open={mobileOpen}
                                onClose={handleDrawerToggle}
                                ModalProps={{ keepMounted: true }}
                                sx={{
                                    '& .MuiDrawer-paper': {
                                        boxSizing: 'border-box',
                                        width: 260,
                                        bgcolor: MAROON,
                                    },
                                }}
                            >
                                {drawer}
                            </Drawer>
                        </>
                    ) : (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            {navItems.map((item) => (
                                <Button
                                    key={item.name}
                                    component="a"
                                    href={`/#${item.section}`}
                                    onClick={handleNavClick(item.section)}
                                    sx={{
                                        textTransform: 'none',
                                        px: 1.5,
                                        py: 0.75,
                                        fontSize: '0.85rem',
                                        fontWeight: isActive(item) ? 800 : 500,
                                        color: isActive(item) ? MAROON : 'text.secondary',
                                        bgcolor: isActive(item) ? alpha(MAROON, 0.09) : 'transparent',
                                        borderRadius: 2,
                                        minHeight: 36,
                                        transition: 'all 0.15s ease',
                                        '&:hover': {
                                            bgcolor: alpha(MAROON, 0.07),
                                            color: MAROON,
                                        },
                                    }}
                                >
                                    {item.name}
                                </Button>
                            ))}
                            <Button
                                variant="contained"
                                size="small"
                                startIcon={<DownloadIcon sx={{ fontSize: 15 }} />}
                                onClick={() => navigate('/print')}
                                sx={{
                                    ml: 1,
                                    textTransform: 'none',
                                    bgcolor: MAROON,
                                    color: 'white',
                                    fontWeight: 700,
                                    fontSize: '0.82rem',
                                    px: 2,
                                    py: 0.75,
                                    borderRadius: 2,
                                    boxShadow: 'none',
                                    '&:hover': { bgcolor: '#4D0000', boxShadow: 'none' },
                                }}
                            >
                                Download PDF
                            </Button>
                        </Box>
                    )}
                </Toolbar>
            </Container>
        </AppBar>
    );
};

export default Navbar;

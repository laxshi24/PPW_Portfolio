import React, { useState } from 'react';
import { Box, Container, Typography, Grid, Paper, Chip, Button, Dialog, DialogContent, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CloseIcon from '@mui/icons-material/Close';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import promptDesignBadge from '../../assets/images/Picture1.png';

const certifications = [
    {
        title: 'Prompt Design in Vertex AI',
        issuer: 'Google Cloud',
        issuerColor: '#4285F4',
        category: 'AI & Cloud',
        badge: 'Skill Badge · Introductory',
        badgeColor: '#34A853',
        badgeImg: promptDesignBadge,
        pdf: null,
        highlight: true,
    },
    {
        title: 'AWS AI Practitioner Challenge',
        issuer: 'Udacity / Accenture',
        issuerColor: '#02B3E4',
        category: 'AI & Cloud',
        date: 'April 6, 2026',
        pdf: '/certificates/AWS.pdf',
    },
    {
        title: 'Get Started with Power Apps Canvas Apps',
        issuer: 'Microsoft Learn',
        issuerColor: '#00A4EF',
        category: 'Low-Code / Cloud',
        date: 'April 6, 2026',
        pdf: '/certificates/PowerApps_Microsoft.pdf',
    },
];

const PdfModal = ({ open, onClose, pdf, title }) => (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden' } }}>
        <Box sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            px: 3, py: 1.5, bgcolor: '#6B0000',
        }}>
            <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>
                {title}
            </Typography>
            <IconButton onClick={onClose} sx={{ color: 'white' }} size="small">
                <CloseIcon />
            </IconButton>
        </Box>
        <DialogContent sx={{ p: 0, height: '75vh' }}>
            <iframe
                src={pdf}
                title={title}
                width="100%"
                height="100%"
                style={{ border: 'none', display: 'block' }}
            />
        </DialogContent>
    </Dialog>
);

const ImageModal = ({ open, onClose, src, title }) => (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
        PaperProps={{ sx: { borderRadius: 3, overflow: 'hidden' } }}>
        <Box sx={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            px: 3, py: 1.5, bgcolor: '#6B0000',
        }}>
            <Typography sx={{ color: 'white', fontWeight: 700, fontSize: '0.95rem' }}>
                {title}
            </Typography>
            <IconButton onClick={onClose} sx={{ color: 'white' }} size="small">
                <CloseIcon />
            </IconButton>
        </Box>
        <DialogContent sx={{
            p: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#f8f8f8',
        }}>
            <Box
                component="img"
                src={src}
                alt={title}
                sx={{
                    maxWidth: '100%',
                    borderRadius: 3,
                    boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
                }}
            />
        </DialogContent>
    </Dialog>
);

const CertCard = ({ cert, index }) => {
    const [pdfModalOpen, setPdfModalOpen] = useState(false);
    const [imgModalOpen, setImgModalOpen] = useState(false);

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                style={{ height: '100%' }}
            >
                <Paper elevation={0} sx={{
                    height: '100%',
                    p: 3,
                    border: '1px solid',
                    borderColor: cert.highlight ? 'rgba(107,0,0,0.3)' : 'rgba(107,0,0,0.12)',
                    borderRadius: 4,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    bgcolor: cert.highlight ? 'rgba(107,0,0,0.02)' : 'white',
                    '&:hover': {
                        boxShadow: '0 12px 40px rgba(107,0,0,0.12)',
                        borderColor: 'rgba(107,0,0,0.3)',
                        transform: 'translateY(-4px)',
                    },
                }}>
                    {cert.highlight && (
                        <Box sx={{
                            position: 'absolute', top: 0, left: 0, right: 0, height: 3, bgcolor: '#6B0000',
                        }} />
                    )}

                    {/* Top row */}
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
                        {/* Icon / Badge image */}
                        {cert.badgeImg ? (
                            <Box
                                onClick={() => setImgModalOpen(true)}
                                sx={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: 2.5,
                                    overflow: 'hidden',
                                    flexShrink: 0,
                                    cursor: 'zoom-in',
                                    border: '1px solid rgba(107,0,0,0.12)',
                                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                                    '&:hover': {
                                        transform: 'scale(1.05)',
                                        boxShadow: '0 4px 16px rgba(66,133,244,0.25)',
                                    },
                                }}
                            >
                                <Box
                                    component="img"
                                    src={cert.badgeImg}
                                    alt={`${cert.title} badge`}
                                    sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                            </Box>
                        ) : (
                            <Box sx={{
                                width: 46, height: 46, borderRadius: 2.5,
                                bgcolor: 'rgba(107,0,0,0.08)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                            }}>
                                <WorkspacePremiumIcon sx={{ color: '#6B0000', fontSize: 24 }} />
                            </Box>
                        )}

                        {/* Category chips */}
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, justifyContent: 'flex-end' }}>
                            <Chip label={cert.category} size="small" sx={{
                                bgcolor: 'rgba(107,0,0,0.07)', color: '#6B0000',
                                fontWeight: 600, fontSize: '0.65rem', height: 20,
                            }} />
                            {cert.badge && (
                                <Chip label={cert.badge} size="small" sx={{
                                    bgcolor: `${cert.badgeColor}18`, color: cert.badgeColor,
                                    fontWeight: 700, fontSize: '0.62rem', height: 20,
                                }} />
                            )}
                        </Box>
                    </Box>

                    {/* Title */}
                    <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.3, flex: 1 }}>
                        {cert.title}
                    </Typography>

                    {/* Issuer & date */}
                    <Box>
                        <Typography variant="body2" sx={{
                            color: cert.issuerColor, fontWeight: 700, fontSize: '0.82rem',
                        }}>
                            {cert.issuer}
                        </Typography>
                        {cert.date && (
                            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                {cert.date}
                            </Typography>
                        )}
                    </Box>

                    {/* Actions */}
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto', flexWrap: 'wrap' }}>
                        {cert.badgeImg && (
                            <Button
                                size="small"
                                variant="outlined"
                                color="primary"
                                startIcon={<ZoomInIcon sx={{ fontSize: 14 }} />}
                                onClick={() => setImgModalOpen(true)}
                                sx={{
                                    fontSize: '0.72rem', fontWeight: 700,
                                    borderWidth: 1.5, px: 1.5,
                                    '&:hover': { borderWidth: 1.5 },
                                }}
                            >
                                View Badge
                            </Button>
                        )}
                        {cert.pdf && (
                            <>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    color="primary"
                                    startIcon={<PictureAsPdfIcon sx={{ fontSize: 14 }} />}
                                    onClick={() => setPdfModalOpen(true)}
                                    sx={{
                                        fontSize: '0.72rem', fontWeight: 700,
                                        borderWidth: 1.5, px: 1.5,
                                        '&:hover': { borderWidth: 1.5 },
                                    }}
                                >
                                    View
                                </Button>
                                <Button
                                    size="small"
                                    component="a"
                                    href={cert.pdf}
                                    target="_blank"
                                    rel="noreferrer"
                                    endIcon={<OpenInNewIcon sx={{ fontSize: 12 }} />}
                                    sx={{
                                        fontSize: '0.72rem', fontWeight: 600,
                                        color: 'text.secondary',
                                        '&:hover': { color: '#6B0000' },
                                    }}
                                >
                                    Open PDF
                                </Button>
                            </>
                        )}
                        {!cert.pdf && !cert.badgeImg && (
                            <Typography variant="caption" sx={{
                                color: 'text.secondary', fontStyle: 'italic', alignSelf: 'center',
                            }}>
                                Digital badge verified
                            </Typography>
                        )}
                    </Box>
                </Paper>
            </motion.div>

            {cert.pdf && (
                <PdfModal
                    open={pdfModalOpen}
                    onClose={() => setPdfModalOpen(false)}
                    pdf={cert.pdf}
                    title={cert.title}
                />
            )}
            {cert.badgeImg && (
                <ImageModal
                    open={imgModalOpen}
                    onClose={() => setImgModalOpen(false)}
                    src={cert.badgeImg}
                    title={cert.title}
                />
            )}
        </>
    );
};

const CertificationsSection = () => {
    return (
        <Box id="certifications" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FFFFFF',
        }}>
            <Container maxWidth="lg">
                <Box
                    component={motion.div}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    sx={{ mb: 6 }}
                >
                    <Typography variant="overline" sx={{
                        color: '#6B0000', fontWeight: 700, letterSpacing: 3, mb: 1, display: 'block',
                    }}>
                        Certifications
                    </Typography>
                    <Typography variant="h3" sx={{ fontWeight: 800, fontSize: { xs: '1.75rem', md: '2.2rem' } }}>
                        Certificates & Awards
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mt: 1 }}>
                        Click <strong>View</strong> or the badge image to preview certificates directly in the browser.
                    </Typography>
                </Box>

                <Grid container spacing={2.5}>
                    {certifications.map((cert, index) => (
                        <Grid item xs={12} sm={6} md={4} key={cert.title} sx={{ display: 'flex' }}>
                            <CertCard cert={cert} index={index} />
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default CertificationsSection;

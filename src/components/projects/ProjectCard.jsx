import React from 'react';
import { Card, CardContent, CardMedia, Typography, Box, Chip, Button } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';

const ProjectCard = ({ title, description, image, tags = [], delay, compact = false, showTags = true, caseStudyUrl }) => {
    return (
        <Card
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay }}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid',
                borderColor: 'divider',
                boxShadow: 'none', // Flat by default
                bgcolor: 'background.paper',
                transition: 'all 0.4s ease',
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.08)', // Soft premium shadow on hover
                    borderColor: 'transparent'
                },
                cursor: 'pointer'
            }}
        >
            <Box sx={{ overflow: 'hidden', height: compact ? 180 : 260, position: 'relative' }}>
                <CardMedia
                    component="img"
                    height="100%"
                    image={image || 'https://placehold.co/600x400/e0e0d0/333333?text=Project+Preview'}
                    alt={title}
                    sx={{
                        transition: 'transform 0.6s ease',
                        '&:hover': { transform: 'scale(1.08)' }
                    }}
                />
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        bgcolor: 'rgba(0,0,0,0.03)',
                        transition: 'opacity 0.3s',
                        opacity: 0,
                        '&:hover': { opacity: 1 }
                    }}
                />
            </Box>
            <CardContent
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: compact ? 1 : 2,
                    p: compact ? 2 : 4,
                }}
            >
                {showTags && tags.length > 0 && (
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {tags.map((tag) => (
                            <Chip
                                key={tag}
                                label={tag}
                                size="small"
                                sx={{
                                    borderRadius: 1,
                                    bgcolor: 'action.hover',
                                    fontWeight: 500,
                                    fontSize: compact ? '0.72rem' : '0.75rem'
                                }}
                            />
                        ))}
                    </Box>
                )}
                <Typography
                    variant={compact ? 'h6' : 'h5'}
                    component="h3"
                    fontWeight="800"
                    sx={{ mt: 0 }}
                >
                    {title}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        lineHeight: compact ? 1.55 : 1.7,
                        fontSize: compact ? '0.9rem' : '0.95rem',
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: compact ? 2 : 3,
                        overflow: 'hidden',
                    }}
                >
                    {description}
                </Typography>
                {caseStudyUrl ? (
                    <Button
                        variant="outlined"
                        size={compact ? 'small' : 'large'}
                        color="primary"
                        endIcon={<ArrowOutwardIcon fontSize="small" />}
                        component="a"
                        href={caseStudyUrl}
                        target="_blank"
                        rel="noreferrer"
                        sx={{
                            alignSelf: 'flex-start',
                            mt: compact ? 0 : 1,
                            fontWeight: 600,
                            '&:hover': { borderWidth: 2 }
                        }}
                    >
                        Case Study
                    </Button>
                ) : null}
            </CardContent>
        </Card>
    );
};

export default ProjectCard;

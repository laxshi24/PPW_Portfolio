import React from 'react';
import { Box, Typography } from '@mui/material';

const SectionHeader = ({
    kicker,
    title,
    align = 'left',
    accent = 'action.active',
    gutterBottom = true,
    kickerProps,
    titleProps,
    sx,
}) => {
    const isCenter = align === 'center';

    const renderTitle = () => {
        if (!title) return null;
        if (typeof title !== 'string') return title;

        const trimmed = title.trim();
        if (!trimmed) return null;

        const words = trimmed.split(/\s+/);
        if (words.length === 1) {
            return (
                <Box component="span" sx={{ color: accent }}>
                    {trimmed}
                </Box>
            );
        }

        const lastWord = words[words.length - 1];
        const leading = words.slice(0, -1).join(' ');

        return (
            <>
                {leading}{' '}
                <Box component="span" sx={{ color: accent }}>
                    {lastWord}
                </Box>
            </>
        );
    };

    return (
        <Box
            sx={{
                textAlign: align,
                ...(gutterBottom ? { mb: { xs: 2, md: 3 } } : null),
                ...sx,
            }}
        >
            {kicker ? (
                <Typography
                    variant="overline"
                    sx={{
                        letterSpacing: 3,
                        fontWeight: 800,
                        color: 'text.secondary',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: isCenter ? 'center' : 'flex-start',
                        gap: 1,
                        mb: 0.5,
                        textTransform: 'uppercase',
                    }}
                    {...kickerProps}
                >
                    {kicker}
                </Typography>
            ) : null}

            {title ? (
                <Typography
                    variant="h2"
                    sx={{
                        fontWeight: 900,
                        lineHeight: 1.05,
                        letterSpacing: '-0.02em',
                        fontSize: { xs: '2.6rem', sm: '3.2rem', md: '4rem' },
                        color: 'text.primary',
                    }}
                    {...titleProps}
                >
                    {renderTitle()}
                </Typography>
            ) : null}
        </Box>
    );
};

export default SectionHeader;

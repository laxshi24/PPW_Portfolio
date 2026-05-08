import React from 'react';
import { Box, Container, Typography, Grid, Paper, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaPython, FaGit, FaGithub, FaFigma } from 'react-icons/fa';
import {
    SiJavascript, SiNextdotjs, SiAngular, SiTailwindcss,
    SiExpress, SiSpring, SiFlutter, SiMongodb, SiMysql, SiMui,
} from 'react-icons/si';
import { MdOutlineMemory } from 'react-icons/md';

const skillGroups = [
    {
        label: 'Frontend',
        color: '#E34F26',
        skills: [
            { name: 'HTML', icon: <FaHtml5 />, iconColor: '#E34F26' },
            { name: 'CSS', icon: <FaCss3Alt />, iconColor: '#264DE4' },
            { name: 'JavaScript', icon: <SiJavascript />, iconColor: '#F7DF1E' },
            { name: 'React', icon: <FaReact />, iconColor: '#61DAFB' },
            { name: 'Next.js', icon: <SiNextdotjs />, iconColor: '#000000' },
            { name: 'Angular', icon: <SiAngular />, iconColor: '#DD0031' },
            { name: 'Tailwind CSS', icon: <SiTailwindcss />, iconColor: '#38BDF8' },
            { name: 'MUI', icon: <SiMui />, iconColor: '#007FFF' },
        ],
    },
    {
        label: 'Backend',
        color: '#68A063',
        skills: [
            { name: 'Node.js', icon: <FaNodeJs />, iconColor: '#68A063' },
            { name: 'Express.js', icon: <SiExpress />, iconColor: '#404040' },
            { name: 'Spring Boot', icon: <SiSpring />, iconColor: '#6DB33F' },
        ],
    },
    {
        label: 'Mobile',
        color: '#54C5F8',
        skills: [
            { name: 'Flutter', icon: <SiFlutter />, iconColor: '#54C5F8' },
        ],
    },
    {
        label: 'AI / ML',
        color: '#FFB347',
        skills: [
            { name: 'Python', icon: <FaPython />, iconColor: '#3776AB' },
            { name: 'Machine Learning', icon: <MdOutlineMemory />, iconColor: '#FF6F00' },
        ],
    },
    {
        label: 'Databases',
        color: '#4DB33D',
        skills: [
            { name: 'MongoDB', icon: <SiMongodb />, iconColor: '#4DB33D' },
            { name: 'MySQL', icon: <SiMysql />, iconColor: '#00618A' },
        ],
    },
    {
        label: 'Tools',
        color: '#F05033',
        skills: [
            { name: 'Git', icon: <FaGit />, iconColor: '#F05033' },
            { name: 'GitHub', icon: <FaGithub />, iconColor: '#181717' },
            { name: 'Figma', icon: <FaFigma />, iconColor: '#A259FF' },
        ],
    },
];

const SkillBadge = ({ skill, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -4, scale: 1.04 }}
    >
        <Paper elevation={0} sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            p: 2,
            border: '1px solid',
            borderColor: 'rgba(107,0,0,0.1)',
            borderRadius: 3,
            cursor: 'default',
            transition: 'all 0.2s ease',
            '&:hover': {
                borderColor: 'rgba(107,0,0,0.35)',
                boxShadow: '0 8px 24px rgba(107,0,0,0.10)',
                bgcolor: 'rgba(107,0,0,0.02)',
            },
        }}>
            <Box sx={{
                fontSize: '1.8rem',
                color: skill.iconColor,
                display: 'flex',
                alignItems: 'center',
            }}>
                {skill.icon}
            </Box>
            <Typography variant="caption" sx={{
                fontWeight: 600,
                color: 'text.primary',
                textAlign: 'center',
                fontSize: '0.7rem',
                lineHeight: 1.2,
            }}>
                {skill.name}
            </Typography>
        </Paper>
    </motion.div>
);

const SkillsSection = () => {
    return (
        <Box id="skills" sx={{
            scrollMarginTop: 'calc(var(--navbar-height, 76px) + 16px)',
            py: { xs: 8, md: 10 },
            bgcolor: '#FDF8F8',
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
                        Skills
                    </Typography>
                    <Typography variant="h3" sx={{
                        fontWeight: 800,
                        fontSize: { xs: '1.75rem', md: '2.2rem' },
                    }}>
                        Technologies I work with
                    </Typography>
                </Box>

                {/* Skill groups */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                    {skillGroups.map((group) => (
                        <Box key={group.label}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                                <Box sx={{
                                    width: 12,
                                    height: 12,
                                    borderRadius: '50%',
                                    bgcolor: group.color,
                                    flexShrink: 0,
                                }} />
                                <Typography variant="subtitle1" sx={{
                                    fontWeight: 700,
                                    color: 'text.primary',
                                    fontSize: '0.95rem',
                                }}>
                                    {group.label}
                                </Typography>
                                <Box sx={{ flex: 1, height: 1, bgcolor: 'rgba(0,0,0,0.08)' }} />
                            </Box>

                            <Box sx={{
                                display: 'grid',
                                gridTemplateColumns: {
                                    xs: 'repeat(3, 1fr)',
                                    sm: 'repeat(4, 1fr)',
                                    md: 'repeat(6, 1fr)',
                                    lg: 'repeat(8, 1fr)',
                                },
                                gap: 1.5,
                            }}>
                                {group.skills.map((skill, idx) => (
                                    <SkillBadge key={skill.name} skill={skill} index={idx} />
                                ))}
                            </Box>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
};

export default SkillsSection;

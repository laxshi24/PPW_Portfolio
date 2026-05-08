import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import HeroSection from '../components/sections/HeroSection';
import PPWContentsSection from '../components/sections/PPWContentsSection';
import AboutSection from '../components/sections/AboutSection';
import ReflectiveJournalSection from '../components/sections/ReflectiveJournalSection';
import CareerPlanSection from '../components/sections/CareerPlanSection';
import SkillsSection from '../components/sections/SkillsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import EducationSection from '../components/sections/EducationSection';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
    return (
        <Box
            component={motion.div}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
        >
            <HeroSection />
            <PPWContentsSection />
            <AboutSection />
            <ReflectiveJournalSection />
            <CareerPlanSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <CertificationsSection />
            <EducationSection />
            <ContactSection />
        </Box>
    );
};

export default Home;

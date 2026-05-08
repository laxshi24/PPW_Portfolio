import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Box } from '@mui/material';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import PrintView from './pages/PrintView';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';

const AnimatedRoutes = () => {
    const location = useLocation();
    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/print" element={<PrintView />} />
                <Route path="*" element={<Home />} />
            </Routes>
        </AnimatePresence>
    );
};

const AppShell = () => {
    const location = useLocation();
    const isPrint = location.pathname === '/print';

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
            {!isPrint && <Navbar />}
            <Box component="main" sx={{ flexGrow: 1 }}>
                <AnimatedRoutes />
            </Box>
            {!isPrint && <Footer />}
        </Box>
    );
};

function App() {
    return (
        <Router>
            <ScrollToTop />
            <AppShell />
        </Router>
    );
}

export default App;

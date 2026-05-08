import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
    const { pathname, hash } = useLocation();

    const getScrollOffset = () => {
        const raw = getComputedStyle(document.documentElement).getPropertyValue('--navbar-height');
        const navbarHeight = Number.parseFloat(raw) || 76;
        return navbarHeight + 16;
    };

    const scrollToIdWithOffset = (targetId) => {
        const element = document.getElementById(targetId);
        if (!element) return;
        const offset = getScrollOffset();
        const top = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), left: 0, behavior: 'smooth' });
    };

    const getSectionFromPathname = (value) => {
        const section = (value || '').replace('/', '');
        if (
            [
                'home',
                'about',
                'reflective',
                'career',
                'cv',
                'education',
                'skills',
                'projects',
                'certificates',
                'contact',
            ].includes(section)
        )
            return section;
        return null;
    };

    useEffect(() => {
        const targetId = (hash && hash.startsWith('#')) ? hash.slice(1) : getSectionFromPathname(pathname);

        if (targetId) {
            requestAnimationFrame(() => {
                scrollToIdWithOffset(targetId);
            });
            return;
        }

        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }, [pathname, hash]);

    return null;
}

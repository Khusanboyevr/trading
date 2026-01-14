import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from './Button';
import LanguageSwitcher from './LanguageSwitcher';

const Header = () => {
    const { t } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t('nav.results'), href: '#results' },
        { name: t('nav.strategy'), href: '#strategy' },
        { name: t('nav.students'), href: '#students' },
        { name: t('nav.about'), href: '#about' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-4' : 'bg-transparent py-6'}`}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <a href="#" className="text-2xl font-heading font-bold text-gold tracking-tighter">
                    TRADER<span className="text-foreground">PRO</span>
                </a>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground hover:text-gold transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <LanguageSwitcher />
                    <Button variant="primary" onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}>
                        {t('nav.start')}
                    </Button>
                </nav>

                <div className="flex items-center gap-4 md:hidden">
                    <LanguageSwitcher />
                    {/* Mobile Toggle */}
                    <button
                        className="text-foreground"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="absolute top-full left-0 right-0 bg-[hsl(var(--background))] border-b border-[hsl(var(--border))] p-4 md:hidden flex flex-col gap-4 shadow-2xl"
                        >
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-lg font-medium text-center py-2 text-[hsl(var(--foreground))]"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Button className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                                {t('nav.start')}
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
};

export default Header;

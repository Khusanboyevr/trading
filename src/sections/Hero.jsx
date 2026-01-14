import { motion } from 'framer-motion';
import Button from '../components/Button';
import { useTranslation } from 'react-i18next';

const Hero = () => {
    const { t } = useTranslation();

    return (
        <section id="home" className="min-h-[80vh] flex items-center justify-center relative overflow-hidden px-4">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/15 rounded-full blur-[120px] -z-10" />

            <div className="container mx-auto relative z-10 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-6 font-heading tracking-tight"
                >
                    {t('hero.title_start')} <br />
                    <span className="text-gold">{t('hero.title_end')}</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
                >
                    {t('hero.subtitle')}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Button variant="primary" onClick={() => document.getElementById('contact').scrollIntoView()}>
                        {t('hero.cta_primary')}
                    </Button>
                    <Button variant="outline" onClick={() => document.getElementById('results').scrollIntoView()}>
                        {t('hero.cta_secondary')}
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;

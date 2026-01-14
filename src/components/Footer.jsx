import { Instagram, Send, Twitter } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    return (
        <footer className="bg-[hsl(var(--secondary))] pt-16 pb-8 border-t border-[hsl(var(--border))]">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-2xl font-bold text-gold mb-4">TRADERPRO</h2>
                        <p className="text-[hsl(var(--muted-foreground))] max-w-sm">
                            {t('footer.desc')}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-4">{t('footer.quick_links')}</h3>
                        <ul className="space-y-2">
                            <li><a href="#results" className="text-[hsl(var(--muted-foreground))] hover:text-gold transition-colors">{t('nav.results')}</a></li>
                            <li><a href="#students" className="text-[hsl(var(--muted-foreground))] hover:text-gold transition-colors">{t('nav.students')}</a></li>
                            <li><a href="#about" className="text-[hsl(var(--muted-foreground))] hover:text-gold transition-colors">{t('nav.about')}</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-white mb-4">{t('footer.connect')}</h3>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-[hsl(var(--background))] rounded-full hover:text-gold transition-colors"><Send size={20} /></a>
                            <a href="#" className="p-2 bg-[hsl(var(--background))] rounded-full hover:text-gold transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="p-2 bg-[hsl(var(--background))] rounded-full hover:text-gold transition-colors"><Twitter size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-[hsl(var(--border))] pt-8 text-center text-[hsl(var(--muted-foreground))] text-sm">
                    © {new Date().getFullYear()} TraderPro. {t('footer.rights')}
                </div>
            </div>
        </footer>
    );
};

export default Footer;

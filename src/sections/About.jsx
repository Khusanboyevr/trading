import { useTranslation } from 'react-i18next';

const About = () => {
    const { t } = useTranslation();
    return (
        <section id="about" className="py-20 bg-[hsl(var(--muted)/0.3)]">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="text-4xl font-bold mb-6"><span className="text-gold">{t('about.title')}</span></h2>
                    <p className="text-lg text-[hsl(var(--muted-foreground))] mb-6">
                        With over 5 years of experience in the financial markets, I have developed a strategy that balances risk and reward perfectly. My goal is not just to teach you how to trade, but how to think like a professional institution.
                    </p>
                    <ul className="space-y-4">
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-gold rounded-full" />
                            Risk Management First Approach
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-gold rounded-full" />
                            Psychology Mastery
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-2 h-2 bg-gold rounded-full" />
                            Live Trading Sessions
                        </li>
                    </ul>
                </div>
                <div className="h-[400px] bg-[hsl(var(--secondary))] rounded-2xl border border-[hsl(var(--border))] flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-tr from-gold/20 to-transparent" />
                    <span className="text-[hsl(var(--muted-foreground))]">Trader Photo / Action Shot</span>
                </div>
            </div>
        </section>
    );
};

export default About;

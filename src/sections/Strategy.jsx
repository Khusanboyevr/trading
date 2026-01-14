import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Strategy = () => {
    const { t } = useTranslation();
    const strategies = [
        {
            title: "Smart Money Concepts (SMC)",
            description: "Learn to trade like the institutions. Identify accumulation, manipulation, and distribution phases to catch the big moves.",
            icon: <TrendingUp size={40} className="text-gold" />
        },
        {
            title: "Price Action",
            description: "Master the language of the charts. No indicators, just pure price movement analysis using candlesticks and patterns.",
            icon: <BarChart2 size={40} className="text-gold" />
        },
        {
            title: "Psychology & Risk",
            description: "The most important aspect of trading. We teach you how to manage your emotions and capital to survive and thrive.",
            icon: <Activity size={40} className="text-gold" />
        }
    ];

    return (
        <section id="strategy" className="py-20 bg-muted/20">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-16"><span className="text-gold">{t('strategy.title')}</span></h2>

                <div className="grid md:grid-cols-3 gap-8">
                    {strategies.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="bg-card p-8 rounded-2xl border border-border hover:border-gold/50 transition-all hover:-translate-y-2 group"
                        >
                            <div className="bg-background/50 w-20 h-20 rounded-full flex items-center justify-center mb-6 border border-border group-hover:border-gold/30 transition-colors">
                                {item.icon}
                            </div>
                            <h3 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{item.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Strategy;

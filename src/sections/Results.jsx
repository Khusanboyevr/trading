import { useTranslation } from 'react-i18next';

const Results = () => {
    const { t } = useTranslation();
    return (
        <section id="results" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12"><span className="text-gold">Proven</span> {t('results.title')}</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Trading Results with Images */}
                    {[
                        { label: t('results.month_growth'), value: "+125%", img: "https://placehold.co/600x400/0f172a/eab308?text=Oct+Chart+PRO" },
                        { label: t('results.month_growth'), value: "+89%", img: "https://placehold.co/600x400/0f172a/eab308?text=Nov+Chart+PRO" },
                        { label: t('results.win_rate'), value: "92%", img: "https://placehold.co/600x400/0f172a/eab308?text=VIP+Signals" }
                    ].map((item, index) => (
                        <div key={index} className="bg-card p-6 rounded-xl border border-border hover:border-gold/50 transition-all hover:-translate-y-2 hover:shadow-[0_0_30px_-10px_rgba(234,179,8,0.3)] group">
                            <div className="h-48 overflow-hidden rounded-lg mb-4 border border-border/50 relative">
                                <div className="absolute inset-0 bg-gold/10 group-hover:bg-transparent transition-colors z-10" />
                                <img
                                    src={item.img}
                                    alt={item.label}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-gold transition-colors">{item.value}</h3>
                            <p className="text-sm text-muted-foreground">{item.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Results;

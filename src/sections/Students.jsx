import { useTranslation } from 'react-i18next';

const Students = () => {
    const { t } = useTranslation();
    return (
        <section id="students" className="py-20">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl font-bold text-center mb-12"><span className="text-gold">{t('students.title')}</span></h2>
                <div className="flex flex-wrap justify-center gap-8">
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="bg-secondary/50 backdrop-blur-sm p-8 rounded-2xl max-w-md border border-border hover:border-gold/30 transition-all shadow-lg">
                            <div className="flex gap-1 mb-4">
                                {[1, 2, 3, 4, 5].map(star => <span key={star} className="text-gold">★</span>)}
                            </div>
                            <p className="italic text-foreground/90 mb-6 text-lg">"The mentorship completely changed my view on the market. I finally became profitable after 3 months of struggle."</p>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center text-gold font-bold">S</div>
                                <div>
                                    <h4 className="font-bold">Student Name</h4>
                                    <p className="text-xs text-[hsl(var(--muted-foreground))]">Pro Trader</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Students;

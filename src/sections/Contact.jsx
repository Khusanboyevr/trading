import Button from '../components/Button';
import { Send, Instagram } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Contact = () => {
    const { t } = useTranslation();
    return (
        <section id="contact" className="py-20">
            <div className="container mx-auto px-4 max-w-7xl">
                <h2 className="text-4xl font-bold text-center mb-12"><span className="text-gold">{t('contact.title')}</span></h2>

                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Column: Form & Socials */}
                    <div className="flex flex-col gap-8">
                        <form className="bg-[hsl(var(--secondary))] p-8 md:p-10 rounded-2xl border border-[hsl(var(--border))] shadow-2xl space-y-6">
                            <h3 className="text-2xl font-bold mb-2"><span className="text-gold">{t('contact.title')}</span></h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{t('contact.name')}</label>
                                    <input type="text" className="bg-[hsl(var(--background))] border border-[hsl(var(--input))] ring-offset-[hsl(var(--background))] p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold" placeholder="John Doe" />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{t('contact.phone')}</label>
                                    <input type="tel" className="bg-[hsl(var(--background))] border border-[hsl(var(--input))] ring-offset-[hsl(var(--background))] p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold" placeholder="+998 90 123 45 67" />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-medium text-[hsl(var(--muted-foreground))]">{t('contact.message')}</label>
                                <textarea rows="4" className="bg-[hsl(var(--background))] border border-[hsl(var(--input))] ring-offset-[hsl(var(--background))] p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold" placeholder="..." />
                            </div>

                            <Button type="submit" variant="primary" className="w-full text-lg shadow-lg shadow-gold/20">
                                {t('contact.send')}
                            </Button>
                        </form>

                        <div className="flex flex-col gap-4">
                            <h3 className="text-xl font-bold"><span className="text-gold">{t('contact.community')}</span></h3>
                            <div className="grid sm:grid-cols-2 gap-4">
                                <a href="https://t.me/your_telegram" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-[#229ED9] hover:bg-[#1e8wb8] text-white px-6 py-4 rounded-xl font-bold transition-transform hover:scale-105 shadow-lg">
                                    <Send size={24} />
                                    Telegram
                                </a>
                                <a href="https://instagram.com/your_instagram" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-4 rounded-xl font-bold transition-transform hover:scale-105 shadow-lg">
                                    <Instagram size={24} />
                                    Instagram
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Map */}
                    <div className="w-full h-[600px] lg:h-full min-h-[500px] rounded-2xl overflow-hidden border border-border shadow-2xl relative group order-first lg:order-last">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.182414704332!2d69.2401!3d41.3111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0xa5a9323b4aa5cb98!2sTashkent%2C%20Uzbekistan!5e0!3m2!1sen!2s!4v1645524675432!5m2!1sen!2s"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            className="grayscale group-hover:grayscale-0 transition-all duration-700 absolute inset-0"
                        ></iframe>
                        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-4 py-2 rounded-lg border border-border">
                            <p className="font-bold text-gold">Our Office</p>
                            <p className="text-sm text-muted-foreground">Tashkent, Uzbekistan</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;

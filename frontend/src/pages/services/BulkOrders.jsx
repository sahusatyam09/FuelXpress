import React from 'react';
import { ArrowRight, Truck, Shield, Phone, Check, BarChart3 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import ServiceInquiryModal from '../../components/ServiceInquiryModal';

const useCases = [
    { icon: '🏗️', title: 'Construction Sites', desc: 'Keep excavators, cranes, and generators running with scheduled bulk diesel deliveries. Set weekly delivery schedules and never shut down work.' },
    { icon: '⚡', title: 'Backup Generators',  desc: 'Critical power infrastructure like hospitals, data centres, and office towers need reliable diesel on demand. We handle emergency top-ups 24/7.' },
    { icon: '🌾', title: 'Agricultural Ops',   desc: 'Fuel tractors and irrigation pumps across large farm areas. Flexible delivery points within your land — no fixed address required.' },
    { icon: '🏭', title: 'Industrial Plants',  desc: 'Manufacturing plants with high diesel consumption get dedicated account managers and custom SLAs to ensure zero production interruptions.' },
];

const volumeTiers = [
    { qty: '100–500L', savings: '₹4/L off',  unit: 'Scheduled / Spot', badge: null },
    { qty: '500–2000L', savings: '₹8/L off', unit: 'Scheduled delivery', badge: 'Popular' },
    { qty: '2000L+', savings: 'Custom rate',  unit: 'Dedicated tanker',  badge: 'Best Value' },
];

export default function BulkOrders() {
    const navigate = useNavigate();
    const [isInquiryModalOpen, setIsInquiryModalOpen] = React.useState(false);

    return (
        <PageTransition>
            <ServiceInquiryModal 
                isOpen={isInquiryModalOpen} 
                onClose={() => setIsInquiryModalOpen(false)} 
                serviceTitle="Bulk Fuel Orders" 
                defaultSubject="Bulk Fuel Inquiry"
            />
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                        <Truck className="w-3 h-3" /> <span>Bulk Fuel Orders</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        Large-Scale Fuel, <span className="text-orange-500">On Your Schedule.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        Construction sites, industrial plants, and large generator banks need reliable, large-volume fuel delivery without the wait. FuelXpress bulk orders go from 100 litres to 10,000+ litres, delivered to any GPS coordinate, with centralized invoicing.
                    </p>
                    <button onClick={() => setIsInquiryModalOpen(true)} className="btn-orange">
                        Request a Bulk Quote <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>

            {/* Use Cases */}
            <section className="py-20 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-5xl mx-auto space-y-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">Who Uses Bulk Orders?</h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                        {useCases.map(u => (
                            <div key={u.title} className="glass-card p-8 flex items-start space-x-5">
                                <div className="text-3xl">{u.icon}</div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{u.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{u.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Volume Tiers */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-10">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white text-center">Volume Pricing</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {volumeTiers.map(t => (
                            <div key={t.qty} className="glass-card p-8 space-y-4 relative">
                                {t.badge && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-orange-500 text-white text-xs font-black rounded-full">{t.badge}</div>
                                )}
                                <p className="text-2xl font-black text-slate-900 dark:text-white">{t.qty}</p>
                                <p className="text-orange-500 font-bold text-lg">{t.savings}</p>
                                <p className="text-sm text-slate-400">{t.unit}</p>
                                <button onClick={() => setIsInquiryModalOpen(true)} className="w-full py-3 rounded-xl font-bold text-sm bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-orange-500 hover:text-white transition-all border border-slate-200 dark:border-slate-700">
                                    Get Quote
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Promises */}
            <section className="py-16 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-6">
                    {[
                        { icon: <Shield className="w-6 h-6 text-green-500" />, t: 'IEC-Certified Fuel', d: 'Every litre traceable to government-approved depots with full certification.' },
                        { icon: <Phone className="w-6 h-6 text-blue-500" />,   t: 'Dedicated Manager',  d: 'Enterprise orders get a dedicated account manager and direct priority line.' },
                        { icon: <BarChart3 className="w-6 h-6 text-purple-500" />,t: 'Delivery Reports', d: 'PDF delivery receipts, GST invoices, and usage analytics every month.' },
                    ].map(b => (
                        <div key={b.t} className="glass-card p-6 flex items-start space-x-4">
                            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 flex-shrink-0">{b.icon}</div>
                            <div>
                                <p className="font-bold text-slate-900 dark:text-white text-sm">{b.t}</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{b.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Need Fuel at Scale?</h2>
                    <p className="text-slate-500 dark:text-slate-400">Our bulk fuel specialists will offer the best rate, schedule a survey of your site, and get your first delivery coordinated within 48 hours.</p>
                    <button onClick={() => setIsInquiryModalOpen(true)} className="btn-orange">
                        Contact Bulk Team <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>
        </PageTransition>
    );
}

import React from 'react';
import { ArrowRight, BarChart3, FileText, Truck, MapPin, Shield, Zap, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../../components/PageTransition';
import ServiceInquiryModal from '../../components/ServiceInquiryModal';

const tiers = [
    {
        name: 'Starter Fleet',
        vehicles: '1–10 vehicles',
        price: '₹89/L',
        note: 'Petrol / HSD',
        features: ['Dedicated app access', 'Digital receipts', 'Same-day delivery', 'Email support'],
        highlight: false,
    },
    {
        name: 'Business Fleet',
        vehicles: '11–50 vehicles',
        price: '₹85/L',
        note: 'Volume discount applied',
        features: ['Everything in Starter', 'Centralized billing dashboard', 'Priority dispatch', 'Dedicated account manager', 'API access'],
        highlight: true,
    },
    {
        name: 'Enterprise',
        vehicles: '50+ vehicles',
        price: 'Custom pricing',
        note: 'Talk to our fleet team',
        features: ['Everything in Business', 'White-label integration', 'Custom SLA & contracts', 'On-site fuel management', '24/7 priority hotline'],
        highlight: false,
    },
];

const features = [
    { icon: <BarChart3 className="w-7 h-7 text-blue-500" />, title: 'Centralized Fleet Dashboard', desc: 'Monitor every refuel event, driver, and vehicle in one unified dashboard. Export reports for accounting in one click.' },
    { icon: <MapPin className="w-7 h-7 text-orange-500" />,  title: 'Live Delivery Tracking',     desc: 'Know exactly when your tanker will arrive at each vehicle. Perfect for tight logistics schedules.' },
    { icon: <FileText className="w-7 h-7 text-green-500" />, title: 'GST-Ready Invoicing',        desc: 'Every delivery generates a GST-compliant invoice automatically, keeping your finance team happy.' },
    { icon: <Shield className="w-7 h-7 text-purple-500" />,  title: 'Certified Fuel Quality',     desc: 'All fuel is sourced from BIS-certified OMC depots. Quality certificates included with each delivery.' },
];

export default function CorporateFleet() {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = React.useState(false);

    return (
        <PageTransition>
            <ServiceInquiryModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                serviceTitle="Corporate Fleet Solutions" 
                defaultSubject="Enterprise Fleet Inquiry"
            />
            {/* Hero */}
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-8">
                    <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">
                        <Truck className="w-3 h-3" /> <span>Corporate Fleet Solutions</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight">
                        Keep Your Fleet Moving. <span className="text-orange-500">Zero Downtime.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl leading-relaxed">
                        FuelXpress Corporate delivers bulk fuel directly to your vehicles — at your depot, your construction site, or any GPS location. No more detours to petrol stations. No more idle vehicles. Just seamless, budgeted, centrally managed refueling.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <button id="fleet-contact-btn" onClick={() => setIsModalOpen(true)} className="btn-orange">
                            Talk to Fleet Team <ArrowRight className="ml-2 w-4 h-4" />
                        </button>
                        <button className="px-8 py-4 rounded-xl font-bold bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition-all">
                            Download Brochure
                        </button>
                    </div>
                </div>
            </section>

            {/* Logos / Trust */}
            <section className="py-10 px-6 bg-slate-50 dark:bg-transparent border-y border-slate-200 dark:border-slate-800">
                <div className="max-w-5xl mx-auto">
                    <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Trusted by logistics leaders across India</p>
                    <div className="flex flex-wrap justify-center gap-6">
                        {['Blue Dart Logistics', 'IndiaFirst Transport', 'CityLink Couriers', 'FleetPrime Co.', 'AgroHaul Ltd'].map(co => (
                            <div key={co} className="px-6 py-3 glass-card text-slate-600 dark:text-slate-400 text-sm font-semibold">
                                {co}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto space-y-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white text-center">
                        Built for Fleet Managers
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {features.map(f => (
                            <div key={f.title} className="glass-card p-8 flex items-start space-x-5">
                                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800/50 flex items-center justify-center flex-shrink-0">
                                    {f.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Pricing Tiers */}
            <section className="py-20 px-6 bg-slate-50 dark:bg-transparent">
                <div className="max-w-5xl mx-auto space-y-10">
                    <div className="text-center space-y-3">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">Transport Fleet Pricing</h2>
                        <p className="text-slate-500 dark:text-slate-400">Transparent volume-based pricing. No hidden charges, ever.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {tiers.map(tier => (
                            <div key={tier.name} className={`glass-card p-8 flex flex-col space-y-6 relative ${tier.highlight ? 'ring-2 ring-orange-500' : ''}`}>
                                {tier.highlight && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-orange-500 text-white text-xs font-black rounded-full uppercase tracking-wide">
                                        Most Popular
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-lg font-black text-slate-900 dark:text-white">{tier.name}</h3>
                                    <p className="text-sm text-slate-400">{tier.vehicles}</p>
                                </div>
                                <div>
                                    <div className="text-3xl font-black text-orange-500">{tier.price}</div>
                                    <div className="text-xs text-slate-400 mt-1">{tier.note}</div>
                                </div>
                                <ul className="space-y-2 flex-1">
                                    {tier.features.map(f => (
                                        <li key={f} className="flex items-start space-x-2 text-sm text-slate-600 dark:text-slate-300">
                                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                            <span>{f}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${tier.highlight ? 'bg-orange-500 text-white hover:bg-orange-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'}`}
                                >
                                    Get Started
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white">Ready to Eliminate Fuel Downtime?</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-lg">Our fleet consultants will set up your account, integrate your vehicle list, and have your first delivery running within 48 hours.</p>
                    <button onClick={() => setIsModalOpen(true)} className="btn-orange">
                        Schedule a Demo <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </div>
            </section>
        </PageTransition>
    );
}

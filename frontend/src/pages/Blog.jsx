import React from 'react';
import { ArrowRight, Clock, Tag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import ServiceInquiryModal from '../components/ServiceInquiryModal';

const articles = [
    {
        emoji: '⚡',
        tag: 'Future of Energy',
        title: "Why Mobile Fuel Delivery is the Uber Moment for the Oil Industry",
        author: 'Ananya Krishnan',
        date: 'March 28, 2025',
        readTime: '5 min read',
        desc: "The $400 billion retail fuel segment is ripe for disruption. We explore how on-demand delivery logistics are reshaping the last mile of energy distribution — from Indian metros to global megacities.",
        color: 'from-orange-500/10 to-transparent',
    },
    {
        emoji: '📊',
        tag: 'Fleet Analytics',
        title: "How Real-Time Fuel Analytics Can Cut Your Fleet Costs by 23%",
        author: 'Rohan Mehta',
        date: 'March 15, 2025',
        readTime: '8 min read',
        desc: "Data-driven fuel management is no longer just for large enterprises. We break down how centralized fuel dashboards, predictive refill scheduling, and driver behaviour analytics dramatically cut fleet operating costs.",
        color: 'from-blue-500/10 to-transparent',
    },
    {
        emoji: '🌱',
        tag: 'Sustainability',
        title: "The Case for Mobile EV Charging: Solving Range Anxiety at Scale",
        author: 'Priya Iyer',
        date: 'February 22, 2025',
        readTime: '6 min read',
        desc: "As EV adoption surges across Indian cities, the charging infrastructure gap is widening. Mobile EV dispatch units could be the bridge between ambitious electrification goals and real-world consumer needs.",
        color: 'from-green-500/10 to-transparent',
    },
];

export default function Blog() {
    const navigate = useNavigate();
    const [isInquiryOpen, setIsInquiryOpen] = React.useState(false);

    return (
        <PageTransition>
            <ServiceInquiryModal 
                isOpen={isInquiryOpen} 
                onClose={() => setIsInquiryOpen(false)} 
                serviceTitle="FuelXpress Insights" 
                defaultSubject="Blog/Media Inquiry"
            />
            <section className="pt-20 pb-16 px-6">
                <div className="max-w-5xl mx-auto space-y-6">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">
                        The FuelXpress Blog
                    </div>
                    <h1 className="text-5xl font-extrabold text-slate-900 dark:text-white">
                        Insights on <span className="text-orange-500">Energy, Tech & Logistics.</span>
                    </h1>
                    <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
                        Perspectives from the team building the future of fuel delivery. We write about the energy sector, fleet technology, and the startup journey.
                    </p>
                </div>
            </section>

            <section className="py-12 px-6">
                <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
                    {articles.map((art, i) => (
                        <article key={i} className="glass-card overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col">
                            {/* Coloured top strip */}
                            <div className={`h-28 bg-gradient-to-br ${art.color} flex items-center justify-center text-5xl border-b border-slate-200 dark:border-slate-800`}>
                                {art.emoji}
                            </div>
                            <div className="p-7 flex flex-col flex-1 space-y-4">
                                <div className="flex items-center space-x-2">
                                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-orange-500/10 text-orange-500">{art.tag}</span>
                                </div>
                                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-orange-500 transition-colors">
                                    {art.title}
                                </h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">{art.desc}</p>
                                <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-200 dark:border-slate-800">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-6 h-6 rounded-full bg-orange-500 text-white flex items-center justify-center font-bold text-[10px]">
                                            {art.author[0]}
                                        </div>
                                        <span className="font-medium text-slate-600 dark:text-slate-300">{art.author}</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <span>{art.date}</span>
                                        <span className="flex items-center space-x-1"><Clock className="w-3 h-3" /><span>{art.readTime}</span></span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            <section className="py-16 px-6">
                <div className="max-w-3xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Get Insights in Your Inbox</h2>
                    <p className="text-slate-500 dark:text-slate-400">Monthly roundups of the best content from our team. Have a story idea or want to contribute? <button onClick={() => setIsInquiryOpen(true)} className="text-orange-500 font-bold hover:underline">Message our Editor</button></p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 text-sm"
                        />
                        <button id="blog-subscribe-btn" className="btn-orange px-6 py-3 text-sm whitespace-nowrap justify-center">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>
        </PageTransition>
    );
}

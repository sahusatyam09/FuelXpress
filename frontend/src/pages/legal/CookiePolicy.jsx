import React from 'react';
import PageTransition from '../../components/PageTransition';

const cookieTypes = [
    {
        name: 'Strictly Necessary',
        required: 'Always Active',
        color: 'bg-green-500',
        examples: 'Session authentication, security tokens, CSRF protection',
        desc: 'These cookies are essential for the Platform to function correctly. They enable core features like login, order processing, and security. You cannot opt out of these.',
    },
    {
        name: 'Analytics & Performance',
        required: 'Optional',
        color: 'bg-blue-500',
        examples: 'Google Analytics, Mixpanel, heatmap tools',
        desc: "Help us understand how users interact with the Platform — which pages are popular, where errors occur, and how our app performs across different devices. All data is aggregated and anonymous.",
    },
    {
        name: 'Marketing & Targeting',
        required: 'Optional',
        color: 'bg-purple-500',
        examples: 'Facebook Pixel, Google Ads remarketing',
        desc: 'Used to show you relevant ads on other platforms after you have visited FuelXpress. These are only set with your consent.',
    },
    {
        name: 'Functional / Preferences',
        required: 'Optional',
        color: 'bg-orange-500',
        examples: 'Theme preference, language, last order address',
        desc: 'Remember your settings and personalisation choices so your experience is consistent across visits.',
    },
];

export default function CookiePolicy() {
    return (
        <PageTransition>
            <section className="pt-20 pb-8 px-6">
                <div className="max-w-3xl mx-auto space-y-4">
                    <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">Legal</div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">Cookie Policy</h1>
                    <p className="text-sm text-slate-400">Last updated: April 1, 2025</p>
                    <div className="h-px bg-slate-200 dark:bg-slate-800" />
                </div>
            </section>
            <section className="py-8 px-6 pb-24">
                <div className="max-w-3xl mx-auto legal-prose text-slate-700 dark:text-slate-300">

                    <p>FuelXpress Technologies Private Limited uses cookies and similar tracking technologies on our website and mobile application. This Cookie Policy explains what cookies are, which ones we use, and how you can control them.</p>

                    <h2>What Are Cookies?</h2>
                    <p>Cookies are small text files placed on your device that allow us to recognise you, remember your preferences, and improve your experience. On our mobile app, we use equivalent technologies such as local storage and device identifiers.</p>

                    <h2>Types of Cookies We Use</h2>
                </div>

                {/* Cookie Type Cards */}
                <div className="max-w-3xl mx-auto space-y-4 my-6">
                    {cookieTypes.map(c => (
                        <div key={c.name} className="glass-card p-6 flex items-start space-x-5">
                            <div className={`w-3 h-16 rounded-full ${c.color} flex-shrink-0 mt-1`} />
                            <div className="flex-1">
                                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                                    <h3 className="font-bold text-slate-900 dark:text-white">{c.name}</h3>
                                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${c.required === 'Always Active' ? 'bg-green-100 dark:bg-green-500/10 text-green-700 dark:text-green-400' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                        {c.required}
                                    </span>
                                </div>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">{c.desc}</p>
                                <p className="text-xs text-slate-400"><strong className="text-slate-500">Examples:</strong> {c.examples}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="max-w-3xl mx-auto legal-prose text-slate-700 dark:text-slate-300">
                    <h2>How to Control or Delete Cookies</h2>
                    <ul>
                        <li><strong>Browser Settings:</strong> Most web browsers allow you to refuse cookies or delete existing cookies through your browser's settings menu. Note that disabling necessary cookies will impair Platform functionality.</li>
                        <li><strong>In-App Settings:</strong> You can manage optional cookie preferences through the Privacy Settings section in your FuelXpress app.</li>
                        <li><strong>Opt-Out Tools:</strong> For analytics cookies, you may opt out via <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">Google Analytics Opt-out</a>. For marketing cookies, visit <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">Your Online Choices</a>.</li>
                    </ul>

                    <h2>Cookies Set by Third Parties</h2>
                    <p>Some cookies on our Platform are set by third-party services integrated into our product. These third parties have their own privacy and cookie policies. We recommend reviewing their policies for full details.</p>

                    <h2>Updates to This Policy</h2>
                    <p>We may update this Cookie Policy periodically to reflect changes in our practices or legal requirements. The updated date at the top of this page will always reflect the most recent version.</p>

                    <h2>Contact Us</h2>
                    <p>For questions about our use of cookies, contact <a href="mailto:privacy@fuelxpress.in" className="text-orange-500 hover:underline">privacy@fuelxpress.in</a>.</p>
                </div>
            </section>
        </PageTransition>
    );
}

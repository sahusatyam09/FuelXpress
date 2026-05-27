import React from 'react';
import PageTransition from '../../components/PageTransition';

const LegalPage = ({ badge, title, lastUpdated, children }) => (
    <PageTransition>
        <section className="pt-20 pb-8 px-6">
            <div className="max-w-3xl mx-auto space-y-4">
                <div className="inline-block px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-widest">
                    {badge}
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white">{title}</h1>
                <p className="text-sm text-slate-400">Last updated: {lastUpdated}</p>
                <div className="h-px bg-slate-200 dark:bg-slate-800" />
            </div>
        </section>
        <section className="py-8 px-6 pb-24">
            <div className="max-w-3xl mx-auto legal-prose text-slate-700 dark:text-slate-300">
                {children}
            </div>
        </section>
    </PageTransition>
);

export default function PrivacyPolicy() {
    return (
        <LegalPage badge="Legal" title="Privacy Policy" lastUpdated="April 1, 2025">

            <p>FuelXpress Technologies Private Limited ("FuelXpress", "we", "our", or "us") is committed to protecting
            your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your
            data when you use our mobile application, website, and related services (collectively, the "Platform").</p>

            <h2>1. Information We Collect</h2>
            <p>We collect information you provide directly to us and information we obtain automatically when you use the Platform:</p>
            <ul>
                <li><strong>Account Data:</strong> Name, mobile number, email address, vehicle registration number.</li>
                <li><strong>Location Data:</strong> precise GPS coordinates when you request a fuel delivery. You may disable location access in your device settings, but this will prevent service.</li>
                <li><strong>Transaction Data:</strong> order history, fuel type, quantities, delivery timestamps, payment method type (we do not store full card numbers).</li>
                <li><strong>Device Data:</strong> device model, OS version, IP address, unique device identifiers, app version.</li>
                <li><strong>Communications:</strong> support chat logs, email correspondence, and feedback forms.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <ul>
                <li>To provide, maintain, and improve the Platform and fuel delivery services.</li>
                <li>To process payments and send order confirmations and receipts.</li>
                <li>To dispatch the nearest available tanker to your pinned location.</li>
                <li>To send service notifications, security alerts, and support messages.</li>
                <li>To detect and prevent fraud, abuse, and safety incidents.</li>
                <li>To comply with applicable laws and regulatory obligations.</li>
                <li>To conduct analytics and research that help us improve our service.</li>
            </ul>

            <h2>3. Information Sharing & Disclosure</h2>
            <p>We do not sell your personal information. We share data only in the following circumstances:</p>
            <ul>
                <li><strong>Service Providers:</strong> Payment processors (Razorpay), SMS/OTP providers, cloud hosting (AWS), and mapping services (Google Maps) under confidentiality agreements.</li>
                <li><strong>Delivery Partners:</strong> Driver name and your delivery location are shared with the assigned driver only for the duration of the delivery.</li>
                <li><strong>Legal Requirements:</strong> When required by court order, law enforcement, or other legal processes.</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or asset sale, with appropriate confidentiality protections.</li>
            </ul>

            <h2>4. Data Retention</h2>
            <p>We retain your account data for as long as your account is active or as needed to provide services. Transaction records are retained for 7 years as required by Indian financial regulations. Location data is retained for 90 days post-delivery.</p>

            <h2>5. Your Rights</h2>
            <ul>
                <li>Access and download your personal data via Account Settings.</li>
                <li>Correct inaccurate information through the Profile section.</li>
                <li>Request deletion of your account and associated data (subject to legal retention requirements).</li>
                <li>Opt out of marketing communications at any time.</li>
                <li>Withdraw consent for location access through device settings.</li>
            </ul>

            <h2>6. Data Security</h2>
            <p>We use TLS 1.3 encryption for all data in transit, AES-256 encryption for stored sensitive data, and tokenize all payment information via PCI-DSS Level 1 certified processors. We conduct annual security audits.</p>

            <h2>7. Children's Privacy</h2>
            <p>The Platform is not directed to individuals under 18 years of age. We do not knowingly collect personal data from minors.</p>

            <h2>8. Contact Our Data Protection Officer</h2>
            <p>For privacy-related concerns, contact: <a href="mailto:privacy@fuelxpress.in" className="text-orange-500 hover:underline">privacy@fuelxpress.in</a></p>
            <p>FuelXpress Technologies Pvt. Ltd., Koregaon Park, Pune 411001, Maharashtra, India.</p>
        </LegalPage>
    );
}
